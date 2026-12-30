import { describe, expect, it } from 'vitest';

import { createRss, createSitemap } from './feeds';
import { renderMarkdown } from './markdown';

const parseXml = (source: string) => new DOMParser().parseFromString(source, 'application/xml');

describe('renderMarkdown', () => {
    it('uses the sizes of a picture cut by the build', () => {
        const html = renderMarkdown('![A "quoted" text](/media/articles/dont-drink-your-coffee-alone.jpg)');
        const image = new DOMParser().parseFromString(html, 'text/html').querySelector('img');

        expect(image?.getAttribute('alt')).toBe('A "quoted" text');
        expect(image?.getAttribute('srcset')).toMatch(/200w.*1200w/);
    });

    it('fails on a missing picture', () => {
        expect(() => renderMarkdown('![](/media/articles/missing.jpg)')).toThrow('missing in src/media');
    });
});

describe('feeds', () => {
    const item = { url: 'https://kirenkov.me/articles/a/', title: 'A & <B>', description: '"C"', date: '2026-12-30' };

    it('escape texts in RSS', () => {
        const channel = { url: 'https://a.b/', feedUrl: 'https://a.b/rss.xml', title: 'Title', description: 'Text' };
        const xml = parseXml(createRss(channel, [item]));

        expect(xml.querySelector('item > title')?.textContent).toBe('A & <B>');
        expect(xml.querySelector('pubDate')?.textContent).toBe('Wed, 30 Dec 2026 00:00:00 GMT');
    });

    it('list pages in the sitemap', () => {
        const xml = parseXml(createSitemap([{ url: 'https://kirenkov.me/' }, item]));

        expect(xml.querySelectorAll('loc')).toHaveLength(2);
        expect(xml.querySelector('lastmod')?.textContent).toBe('2026-12-30');
    });
});
