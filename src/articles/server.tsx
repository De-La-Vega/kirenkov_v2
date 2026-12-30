import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nextProvider } from 'react-i18next';

import type { TArticleRecord } from '../content/schema';
import { createI18n } from '../createI18n';
import { ARTICLES_URL, articleRecords, getArticle, getVersions } from '../data/articles';
import { LANGUAGE, LOCAL_STORAGE_KEY } from '../enums';
import { Footer } from '../sections/Footer';
import { HeroShell } from '../sections/Hero/HeroShell';

import { ArticleList } from './ArticleList';
import { ArticlePage } from './ArticlePage';
import { createRss, createSitemap } from './feeds';
import { Layout } from './Layout';
import { renderMarkdown } from './markdown';
import { Translated } from './Translated';

export type TPage = { path: string; lang: string; head: string; body: string };

const SITE_URL = 'https://kirenkov.me';
const AUTHOR = 'Vitaliy Kirenkov';

const bodies = import.meta.glob<string>('../content/articles/*.md', {
    eager: true,
    query: '?body',
    import: 'default',
});
// JPEG, because not every link preview can show WebP
const previews = import.meta.glob<string>('../media/articles/*.{webp,jpg,jpeg,png}', {
    eager: true,
    query: '?w=1200&h=630&fit=cover&format=jpg',
    import: 'default',
});

const russian = createI18n(LANGUAGE.RU);
/** Picks the language of the visitor before the first paint, see src/i18n.ts */
const APPLY_LANGUAGE = `
document.documentElement.lang =
    /^ru\\b/i.test(localStorage.getItem('${LOCAL_STORAGE_KEY.APP_LANGUAGE}') || navigator.language) ? 'ru' : 'en';
`;
const APPLY_LIST_TITLE = `
if (document.documentElement.lang === 'ru')
    document.title = '${russian.t('articles.title')} | ${russian.t('hero.alt')}';
`;

const toAbsolute = (path: string) => new URL(path, SITE_URL).href;
const getUrl = (slug: string) => toAbsolute(`${ARTICLES_URL}${slug}/`);
const getLanguage = (lang: string) => (lang === LANGUAGE.RU ? LANGUAGE.RU : LANGUAGE.EN);

type THead = { title: string; description: string; url: string; image: string; children: ReactNode };

const Head = ({ title, description, url, image, children }: THead) => (
    <>
        <title>{`${title} | ${AUTHOR}`}</title>
        <meta name="description" content={description} />
        <meta name="author" content={AUTHOR} />
        <link rel="canonical" href={url} />
        <meta property="og:site_name" content={AUTHOR} />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: a constant
            dangerouslySetInnerHTML={{ __html: APPLY_LANGUAGE }}
        />
        {children}
    </>
);

const getStructuredData = ({ title, description, date, lang, slug }: TArticleRecord, image: string) =>
    JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        image,
        datePublished: date,
        inLanguage: lang,
        mainEntityOfPage: getUrl(slug),
        author: { '@type': 'Person', name: AUTHOR, url: `${SITE_URL}/` },
    }).replaceAll('<', '\\u003c');

const getArticlePage = (record: TArticleRecord): TPage => {
    const { slug, lang, title, description, date, cover, tags } = record;
    const article = getArticle(record, getLanguage(lang));
    const image = toAbsolute(previews[`..${cover}`]);
    const versions = getVersions(articleRecords, record);

    return {
        path: article.link,
        lang,
        head: renderToStaticMarkup(
            <Head title={title} description={description} url={getUrl(slug)} image={image}>
                <meta property="og:type" content="article" />
                <meta property="article:published_time" content={date} />
                <meta property="article:author" content={`${SITE_URL}/`} />
                {tags.map((tag, index) => (
                    <meta key={tag} property="article:tag" content={article.tags[index]} />
                ))}
                {versions.length > 1 &&
                    versions.map((version) => (
                        <link key={version.slug} rel="alternate" hrefLang={version.lang} href={getUrl(version.slug)} />
                    ))}
                <script
                    type="application/ld+json"
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: escaped above
                    dangerouslySetInnerHTML={{ __html: getStructuredData(record, image) }}
                />
            </Head>,
        ),
        body: renderToStaticMarkup(
            <I18nextProvider i18n={createI18n(lang)}>
                <Layout>
                    <main>
                        <ArticlePage
                            article={article}
                            tagIds={tags}
                            html={renderMarkdown(bodies[`../content/articles/${slug}.md`])}
                        />
                        <Translated>
                            <Footer />
                        </Translated>
                    </main>
                </Layout>
            </I18nextProvider>,
        ),
    };
};

const getListPage = (): TPage => {
    const { t } = createI18n(LANGUAGE.EN);

    return {
        path: ARTICLES_URL,
        lang: LANGUAGE.EN,
        head: renderToStaticMarkup(
            <Head
                title={t('articles.title')}
                description={t('articles.description')}
                url={toAbsolute(ARTICLES_URL)}
                image={toAbsolute('/og-image.jpg')}
            >
                <meta property="og:type" content="website" />
                <script
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: a constant
                    dangerouslySetInnerHTML={{ __html: APPLY_LIST_TITLE }}
                />
            </Head>,
        ),
        body: renderToStaticMarkup(
            <I18nextProvider i18n={createI18n(LANGUAGE.EN)}>
                <Layout>
                    <main>
                        <Translated>
                            <ArticleList />
                            <Footer />
                        </Translated>
                    </main>
                </Layout>
            </I18nextProvider>,
        ),
    };
};

export const getPages = (): TPage[] => [getListPage(), ...articleRecords.map(getArticlePage)];

export const getFiles = (): Record<string, string> => {
    const { t } = createI18n(LANGUAGE.EN);
    const items = articleRecords.map(({ slug, title, description, date }) => ({
        url: getUrl(slug),
        title,
        description,
        date,
    }));

    return {
        'rss.xml': createRss(
            {
                url: toAbsolute(ARTICLES_URL),
                feedUrl: toAbsolute('/rss.xml'),
                title: AUTHOR,
                description: t('articles.description'),
            },
            items,
        ),
        'sitemap.xml': createSitemap([{ url: toAbsolute('/') }, { url: toAbsolute(ARTICLES_URL) }, ...items]),
    };
};

/** First screen of the home page in every language */
export const getHero = (): string =>
    Object.values(LANGUAGE)
        .map((language) =>
            renderToStaticMarkup(
                <I18nextProvider i18n={createI18n(language)}>
                    <HeroShell language={language} />
                </I18nextProvider>,
            ),
        )
        .join('');
