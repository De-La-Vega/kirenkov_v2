import { expect, test } from '@playwright/test';

// Without preparePage, because its clock also replaces `performance`
test('static first screen follows the language and stays hidden when the page opens below it', async ({ page }) => {
    const visibleTitle = page.locator('h1:visible');
    await page.goto('/');
    await expect(page.locator('[data-hero-shell]')).toHaveCount(0);
    await page.evaluate(() => {
        localStorage.setItem('app_language', 'ru');
        window.scrollTo({ top: 5000, behavior: 'instant' });
    });

    await page.route(/\/assets\/index-.*\.js/, (route) => route.abort());
    await page.reload();
    await expect(page.locator('[data-hero-shell][data-language="ru"]')).toBeVisible();
    await expect(visibleTitle).toHaveCount(0);

    await page.goto('/?new');
    await expect(visibleTitle).toHaveText(/Виталий/);

    await page.goto('/?section#portfolio');
    await expect(page.locator('[data-hero-shell][data-language="ru"]')).toBeVisible();
    await expect(visibleTitle).toHaveCount(0);
});
