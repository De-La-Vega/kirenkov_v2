import { expect, type Locator, test } from '@playwright/test';

import { preparePage } from './helpers';

test.beforeEach(async ({ page }) => {
    await preparePage(page);
    await page.goto('/');
});

test('opens a section from the navigation', async ({ page }) => {
    const navigation = page.getByRole('navigation');
    await expect(navigation).not.toBeInViewport();

    await page.getByRole('button', { name: 'Open navigation' }).click();
    await navigation.getByRole('link', { name: 'Portfolio' }).click();

    await expect(navigation).not.toBeInViewport();
    await expect(page.getByRole('heading', { name: 'Portfolio', level: 2 })).toBeInViewport();
});

test('closes the navigation with Escape', async ({ page }) => {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('navigation')).toBeInViewport();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('navigation')).not.toBeInViewport();
});

test('closes the navigation with a click outside of it', async ({ page }) => {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('navigation')).toBeInViewport({ ratio: 1 });

    await page.mouse.click(20, 400);
    await expect(page.getByRole('navigation')).not.toBeInViewport();
});

test('switches and remembers the language and the theme', async ({ page }) => {
    const html = page.locator('html');
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.getByRole('button', { name: 'РУ' }).click();
    await page
        .getByRole('button', { name: 'Темная' })
        .or(page.getByRole('button', { name: 'Тёмная' }))
        .click();

    await expect(html).toHaveAttribute('lang', 'ru');
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(html).toHaveAttribute('lang', 'ru');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('heading', { name: 'Портфолио', level: 2 })).toBeAttached();
});

test('filters the timeline', async ({ page }) => {
    const timeline = page.locator('#timeline');
    await timeline.getByRole('button', { name: 'Hobby' }).click();

    await expect(timeline.getByRole('heading', { name: 'Puzzles' })).toBeAttached();
    await expect(timeline.getByRole('heading', { name: 'PwC' })).toHaveCount(0);
});

test('moves the timeline wave with the scroll', async ({ page }) => {
    const heading = page.getByRole('heading', { name: 'PwC' });
    const item = page.locator('[data-timeline-item]').filter({ has: heading });

    await expect(item).toHaveCSS('opacity', '0');
    await heading.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(item).toHaveCSS('opacity', '1');
    await expect(item).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
});

test('shows the timeline without the wave when motion is reduced', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();

    await expect(page.locator('[data-timeline-item]').last()).toHaveCSS('opacity', '1');
});

for (const language of ['en', 'ru']) {
    test(`timeline texts do not overlap on mobile: ${language}`, async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await page.evaluate((value) => localStorage.setItem('app_language', value), language);
        await page.reload();
        await page.evaluate(() => document.fonts.ready);

        const overlaps = await page.evaluate(() => {
            const boxes = [...document.querySelectorAll('[data-wave-anchor]')].map((element) => ({
                text: element.textContent?.slice(0, 20),
                isLeft: (element.closest('[data-timeline-item]') as HTMLElement).classList.contains('col-start-1'),
                rect: element.getBoundingClientRect(),
            }));

            return boxes.flatMap((a, index) =>
                boxes
                    .slice(index + 1)
                    .filter((b) => a.isLeft === b.isLeft)
                    .filter((b) => Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top) > 1)
                    .map((b) => `${a.text} / ${b.text}`),
            );
        });

        expect(overlaps).toEqual([]);
    });
}

test('opens photos in the lightbox from the keyboard', async ({ page }) => {
    await page.locator('#timeline').getByRole('button', { name: 'PwC' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.pswp')).toBeVisible();
});

test('plays the YouTube video after a click', async ({ page }) => {
    await page.route(/youtube-nocookie\.com/, (route) => route.fulfill({ body: '' }));
    const portfolio = page.locator('#portfolio');
    await portfolio.getByRole('tab', { name: 'YouTube' }).click();
    await portfolio.getByRole('button', { name: 'Play video' }).click();

    await expect(portfolio.locator('iframe')).toBeAttached();
});

for (const width of [375, 800, 1440]) {
    test(`static first screen matches the rendered one: ${width}px`, async ({ page }) => {
        const getLayout = () =>
            page.locator('header:visible').evaluate((header) => {
                const image = header.querySelector('img') as HTMLImageElement;
                const parts = header.querySelectorAll('picture + div > div, h1, li, a');
                const boxes = [image, ...parts].map((element) => {
                    const { x, y, width, height } = element.getBoundingClientRect();
                    return [x, y, width, height].map(Math.round).join();
                });
                return [image.currentSrc, ...boxes];
            });

        await page.setViewportSize({ width, height: 900 });
        await page.route(/\/assets\/index-.*\.js/, (route) => route.abort());
        await page.reload();
        await expect(page.locator('h1:visible')).toHaveText(/Vitaliy/);
        await page.evaluate(() => document.fonts.ready);
        const staticLayout = await getLayout();

        await page.unroute(/\/assets\/index-.*\.js/);
        await page.reload();
        await expect(page.locator('[data-hero-shell]')).toHaveCount(0);
        await expect(page.locator('h1')).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        expect(await getLayout()).toEqual(staticLayout);
    });
}

test('zooms on hover only the pictures that open in full size', async ({ page }) => {
    const getScale = (image: Locator) => image.evaluate((element) => getComputedStyle(element).scale);

    const photo = page.locator('#timeline').getByRole('button', { name: 'PwC' }).locator('img');
    await photo.hover();
    await expect.poll(() => getScale(photo)).toBe('1.1');

    for (const cover of [page.locator('#articles li a img').first(), page.locator('#publications li a img').first()]) {
        await cover.hover();
        await page.waitForTimeout(300);
        expect(await getScale(cover)).toBe('none');
    }
});

test('alternates the background of the sections', async ({ page }) => {
    const colors = await page
        .locator('main > *')
        .evaluateAll((sections) => sections.map((section) => getComputedStyle(section).backgroundColor));

    expect(colors).toHaveLength(8);
    for (const [index, color] of colors.entries()) expect(color).not.toBe(colors[index + 1]);
});
