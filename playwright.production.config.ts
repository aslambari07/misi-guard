import { defineConfig } from '@playwright/test';

const productionUrl = process.env.MISI_GUARD_PRODUCTION_URL ?? 'https://misi-guard.vercel.app';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'artifacts/vercel-production-final/playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: productionUrl,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
