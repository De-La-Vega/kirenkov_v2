import { expect, test } from '@playwright/test';

import { preparePage } from './helpers';

const SLUG = 'a-mentor-who-asked-instead-of-answering';
const TITLE = 'A mentor who asked instead of answering';
const URL = `https://kirenkov.me/articles/${SLUG}/`;

test.describe('without scripts', () => {
    test.use({ javaScriptEnabled: false });

    test('an article is a static page with its own meta tags', async ({ page, request }) => {
        await page.goto(`/articles/${SLUG}/`);

        await expect(page).toHaveTitle(`${TITLE} | Vitaliy Kirenkov`);
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITLE);
        await expect(page.getByText('He made sure I took them myself')).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', URL);

        const getMeta = (name: string) =>
            page.locator(`meta[property="${name}"], meta[name="${name}"]`).getAttribute('content');
        expect(await getMeta('og:title')).toBe(TITLE);
        expect(await getMeta('og:type')).toBe('article');
        expect(await getMeta('og:url')).toBe(URL);
        expect(await getMeta('article:published_time')).toBe('2026-12-30');
        expect(await getMeta('description')).toBe(await getMeta('og:description'));

        const image = await request.get(new globalThis.URL((await getMeta('og:image')) ?? '').pathname);
        expect(image.headers()['content-type']).toBe('image/jpeg');

        const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '');
        expect(data).toMatchObject({ '@type': 'BlogPosting', headline: TITLE, mainEntityOfPage: URL });
    });

    test('the list links to every article of the sitemap and RSS', async ({ page, request }) => {
        await page.goto('/articles/');
        const links = await page
            .locator('main li a[href^="/articles/"]')
            .evaluateAll((items) => items.map((item) => `https://kirenkov.me${item.getAttribute('href')}`));
        const sitemap = await (await request.get('/sitemap.xml')).text();
        const rss = await (await request.get('/rss.xml')).text();

        expect(links.length).toBeGreaterThan(0);
        for (const link of links) {
            expect(sitemap).toContain(`<loc>${link}</loc>`);
            expect(rss).toContain(`<link>${link}</link>`);
        }
    });
});

test('opens an article from the home page and returns to a section', async ({ page }) => {
    await preparePage(page);
    await page.goto('/');
    await page.locator('#articles').getByRole('link', { name: 'All articles' }).click();
    await page.getByRole('link', { name: TITLE }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITLE);

    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('button', { name: 'Dark' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.getByRole('navigation').getByRole('link', { name: 'Portfolio' }).click();
    await expect(page).toHaveURL('/#portfolio');
    await expect(page.getByRole('heading', { name: 'Portfolio', level: 2 })).toBeInViewport();
});

test('shows the pages in the language of the visitor and the text of an article in its own', async ({ page }) => {
    await preparePage(page, { app_language: 'ru' });
    await page.goto('/articles/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Статьи');
    await expect(page).toHaveTitle('Статьи | Виталий Киренков');

    await page.getByRole('link', { name: TITLE }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('link', { name: 'Все статьи' })).toBeVisible();

    await page.getByRole('button', { name: 'Открыть меню' }).click();
    await page.getByRole('button', { name: 'EN' }).click();
    await expect(page.getByRole('link', { name: 'All articles' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Все статьи' })).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(TITLE);
});

test('the list has the language of the visitor before the script loads and can be switched', async ({ page }) => {
    const heading = page.locator('h1:visible');
    await preparePage(page, { app_language: 'ru' });
    await page.route(/\/assets\/.*\.js/, (route) => route.abort());
    await page.goto('/articles/');
    await expect(heading).toHaveText('Статьи');
    await expect(page).toHaveTitle('Статьи | Виталий Киренков');

    await page.unroute(/\/assets\/.*\.js/);
    await page.reload();
    await page.getByRole('button', { name: 'Открыть меню' }).click();
    await page.getByRole('button', { name: 'EN' }).click();
    await expect(heading).toHaveText('Articles');
    await expect(page).toHaveTitle('Articles | Vitaliy Kirenkov');
});
