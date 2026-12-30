const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const escapeXml = (value: string) => value.replace(/[&<>"']/g, (character) => ENTITIES[character]);

type TItem = { url: string; title: string; description: string; date: string };

export const createRss = (
    channel: { url: string; feedUrl: string; title: string; description: string },
    items: TItem[],
) =>
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escapeXml(channel.title)}</title>
<link>${escapeXml(channel.url)}</link>
<description>${escapeXml(channel.description)}</description>
<atom:link href="${escapeXml(channel.feedUrl)}" rel="self" type="application/rss+xml"/>
${items
    .map(
        ({ url, title, description, date }) => `<item>
<title>${escapeXml(title)}</title>
<link>${escapeXml(url)}</link>
<guid>${escapeXml(url)}</guid>
<pubDate>${new Date(date).toUTCString()}</pubDate>
<description>${escapeXml(description)}</description>
</item>
`,
    )
    .join('')}</channel>
</rss>
`;

export const createSitemap = (pages: { url: string; date?: string }[]) =>
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
    .map(
        ({ url, date }) =>
            `    <url>\n        <loc>${escapeXml(url)}</loc>\n${date ? `        <lastmod>${date}</lastmod>\n` : ''}    </url>\n`,
    )
    .join('')}</urlset>
`;
