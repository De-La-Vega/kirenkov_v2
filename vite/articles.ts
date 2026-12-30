import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, type Plugin, type ResolvedConfig } from 'vite';
import { parse } from 'yaml';

import type { TPage } from '../src/articles/server';

const HERO = '<!--hero-->';
const TEMPLATE = 'article.html';
const SERVER_ENTRY = 'src/articles/server.tsx';
const ARTICLE = /\/src\/content\/articles\/[^/]+\.md$/;
const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/;

type TServerModule = { getHero: () => string; getPages: () => TPage[]; getFiles: () => Record<string, string> };

export const parseArticle = (source: string) => {
    const match = FRONT_MATTER.exec(source);
    if (!match) throw new Error('An article must start with front matter between two "---" lines');

    return { meta: parse(match[1]) as Record<string, unknown>, body: match[2].trim() };
};

const fillTemplate = (template: string, { lang, head, body }: TPage) =>
    template
        .replace('<html lang="en">', `<html lang="${lang}">`)
        .replace('<!--head-->', () => head)
        .replace('<!--body-->', () => body);

/**
 * Articles are Markdown files. `import '….md'` gives the front matter and `import '….md?body'` the text,
 * so the texts stay out of the scripts. Every article becomes a static page, together with the list of articles,
 * the RSS feed and the sitemap. The first screen of the home page is rendered the same way.
 */
export const articles = (): Plugin[] => {
    let config: ResolvedConfig;

    return [
        {
            name: 'articles:markdown',
            enforce: 'pre',
            configResolved(resolved) {
                config = resolved;
            },
            async load(id) {
                const [path, query] = id.split('?');
                if (!ARTICLE.test(path)) return;

                const { meta, body } = parseArticle(await readFile(path, 'utf8'));
                const isBuild = config.command === 'build';
                // Keep the drafts and the links to the copies out of the published scripts
                const isHidden = isBuild && !meta.published;
                if (isBuild) delete meta.crossposts;
                const value = isHidden ? null : query?.split('&').includes('body') ? body : meta;

                return { code: `export default ${JSON.stringify(value)};`, moduleType: 'js' };
            },
        },
        {
            name: 'articles:dev',
            apply: 'serve',
            async transformIndexHtml(html, { server }) {
                if (!server || !html.includes(HERO)) return;
                const module = (await server.ssrLoadModule(`/${SERVER_ENTRY}`)) as TServerModule;

                return html.replace(HERO, () => module.getHero());
            },
            configureServer(server) {
                server.middlewares.use(async (request, response, next) => {
                    const path = new URL(request.url ?? '/', 'http://localhost').pathname;
                    if (!/^\/(articles(\/.*)?|rss\.xml|sitemap\.xml)$/.test(path)) return next();

                    try {
                        const module = (await server.ssrLoadModule(`/${SERVER_ENTRY}`)) as TServerModule;
                        const file = module.getFiles()[path.slice(1)];
                        const page = module.getPages().find((item) => item.path === `${path.replace(/\/$/, '')}/`);

                        if (file) {
                            response.setHeader('Content-Type', 'application/xml; charset=utf-8').end(file);
                        } else if (page) {
                            const template = await readFile(join(server.config.root, TEMPLATE), 'utf8');
                            const html = await server.transformIndexHtml(page.path, fillTemplate(template, page));
                            response.setHeader('Content-Type', 'text/html; charset=utf-8').end(html);
                        } else {
                            next();
                        }
                    } catch (error) {
                        next(error);
                    }
                });
            },
        },
        {
            name: 'articles:build',
            apply: (_, { command, isPreview }) => command === 'build' && !isPreview,
            config: ({ build: options }) =>
                options?.ssr ? undefined : { build: { rollupOptions: { input: ['index.html', TEMPLATE] } } },
            async closeBundle(error?: Error) {
                if (error || config.build.ssr) return;

                const outDir = resolve(config.root, config.build.outDir);
                const serverDir = join(config.root, 'node_modules/.articles');
                await build({
                    root: config.root,
                    logLevel: 'warn',
                    build: {
                        ssr: SERVER_ENTRY,
                        ssrEmitAssets: true,
                        outDir: serverDir,
                        emptyOutDir: true,
                        copyPublicDir: false,
                    },
                });
                const module = (await import(
                    `${pathToFileURL(join(serverDir, 'server.js')).href}?t=${Date.now()}`
                )) as TServerModule;

                // Pictures that only the static pages use, e.g. the ones for link previews
                await cp(join(serverDir, 'assets'), join(outDir, 'assets'), {
                    recursive: true,
                    filter: (path) => extname(path) !== '.js',
                });

                const template = await readFile(join(outDir, TEMPLATE), 'utf8');
                const home = await readFile(join(outDir, 'index.html'), 'utf8');
                const files = {
                    'index.html': home.replace(HERO, () => module.getHero()),
                    ...module.getFiles(),
                    ...Object.fromEntries(
                        module.getPages().map((page) => [`${page.path}index.html`, fillTemplate(template, page)]),
                    ),
                };
                for (const [path, content] of Object.entries(files)) {
                    await mkdir(dirname(join(outDir, path)), { recursive: true });
                    await writeFile(join(outDir, path), content);
                }

                await rm(join(outDir, TEMPLATE));
                await rm(serverDir, { recursive: true });
                config.logger.info(`✓ ${Object.keys(files).length} static files`);
            },
        },
    ];
};
