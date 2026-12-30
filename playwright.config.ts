import { defineConfig } from '@playwright/test';

const PORT = 4173;
const isCI = !!process.env.CI;
// Point the suite at another build, e.g. to record a baseline from an older revision.
const externalUrl = process.env.E2E_BASE_URL;

export default defineConfig({
    testDir: './e2e',
    fullyParallel: true,
    timeout: 60_000,
    expect: { timeout: 20_000 },
    forbidOnly: isCI,
    workers: isCI ? 2 : 4,
    reporter: isCI ? 'github' : 'list',
    snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
    use: {
        baseURL: externalUrl ?? `http://localhost:${PORT}`,
        channel: isCI ? undefined : 'chrome',
        trace: isCI ? 'retain-on-failure' : 'off',
    },
    webServer: externalUrl
        ? undefined
        : { command: 'npm run preview', port: PORT, reuseExistingServer: !isCI },
});
