import type { Page } from '@playwright/test';

/** Keeps analytics clean and freezes the date the "years of experience" block depends on. */
export async function preparePage(page: Page, storage: Record<string, string> = {}) {
    await page.route(/mc\.yandex\.ru/, (route) => route.abort());
    await page.clock.setFixedTime(new Date('2026-06-15T12:00:00Z'));
    await page.addInitScript((entries) => {
        for (const [key, value] of Object.entries(entries)) {
            localStorage.setItem(key, value);
        }
    }, storage);
}
