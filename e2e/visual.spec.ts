import { expect, test } from '@playwright/test';

import { preparePage } from './helpers';

const VIEWPORTS = {
    desktop: { width: 1440, height: 900 },
    tablet: { width: 800, height: 1000 },
    mobile: { width: 375, height: 812 },
};

type TCase = { viewport: keyof typeof VIEWPORTS; theme: string; language: string; tab: string };

const viewports = Object.keys(VIEWPORTS) as (keyof typeof VIEWPORTS)[];
const cases: TCase[] = viewports.flatMap((viewport) => [
    ...['light', 'dark'].flatMap((theme) =>
        ['en', 'ru'].map((language) => ({ viewport, theme, language, tab: 'management' })),
    ),
    ...['programming', 'blogging', 'consulting'].map((tab) => ({ viewport, theme: 'light', language: 'en', tab })),
]);

const FREEZE_MOTION = `
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .timeline-item, [data-timeline-item] { opacity: 1 !important; transform: none !important; }
`;
// Everything outside <main> is fixed to the viewport and would land on sections at random offsets.
const HIDE_FIXED = '#root > *:not(main) { display: none !important; }';

const SECTIONS = ['hero', 'experience', 'timeline', 'skills', 'portfolio', 'articles', 'publications', 'footer'];

for (const { viewport, theme, language, tab } of cases) {
    const name = [viewport, theme, language, tab].join('-');

    test(`sections: ${name}`, { tag: '@visual' }, async ({ page }) => {
        await page.setViewportSize(VIEWPORTS[viewport]);
        await preparePage(page, {
            app_theme: theme,
            app_language: language,
            active_skills_type: tab,
            active_portfolio_type: tab,
        });
        await page.goto('/');
        await page.addStyleTag({ content: FREEZE_MOTION });
        await page.evaluate(async () => {
            const images = [...document.images];
            for (const image of images) image.loading = 'eager';
            await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
            await document.fonts.ready;
        });

        const mask = [page.locator('.typed-cursor').locator('..'), page.locator('video')];

        if (tab === 'management') {
            await expect.soft(page).toHaveScreenshot(`${name}/top.png`, { mask, maxDiffPixels: 250 });
            await page.getByRole('button', { name: /Open navigation|Открыть меню/ }).click();
            await expect.soft(page).toHaveScreenshot(`${name}/navigation.png`, { mask, maxDiffPixels: 250 });
            await page.getByRole('button', { name: /Close navigation|Закрыть меню/ }).click();
        }

        await page.addStyleTag({ content: HIDE_FIXED });
        const sections = page.locator('main > *');
        await expect(sections).toHaveCount(SECTIONS.length);

        for (const [index, section] of SECTIONS.entries()) {
            if (tab !== 'management' && section !== 'skills' && section !== 'portfolio') continue;
            await expect
                .soft(sections.nth(index))
                .toHaveScreenshot(`${name}/${section}.png`, { mask, maxDiffPixels: 250 });
        }
    });
}
