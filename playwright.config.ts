import { defineConfig } from '@playwright/test';
import { randomBytes } from 'node:crypto';

const testPort = process.env.MISI_GUARD_PLAYWRIGHT_PORT ?? '3000';
const qaDistDir = process.env.MISI_GUARD_DIST_DIR ?? '.next-qa';
const productionEvidence = process.env.MISI_GUARD_PLAYWRIGHT_PRODUCTION === '1';
const noDataFile = process.env.MISI_GUARD_PLAYWRIGHT_NO_DATA_FILE === '1';
const generatedQaSession = productionEvidence && !process.env.MISI_GUARD_DEMO_SESSION_TOKEN && !process.env.MISI_GUARD_VERCEL_NO_TOKEN ? `MISI_GUARD_DEMO_SESSION_TOKEN=${randomBytes(32).toString('hex')} ` : '';
const dataPreparation = noDataFile ? '' : 'cp data/misi-guard.json /tmp/misi-guard-qa.json && ';
const dataEnvironment = noDataFile ? 'MISI_GUARD_DATA_FILE=/tmp/misi-guard-vercel-missing.json ' : 'MISI_GUARD_DATA_FILE=/tmp/misi-guard-qa.json ';
const serverCommand = productionEvidence
  ? `${dataPreparation}${dataEnvironment}MISI_GUARD_DIST_DIR=${qaDistDir} npm run build && ${generatedQaSession}${dataEnvironment}MISI_GUARD_DIST_DIR=${qaDistDir} PORT=${testPort} npm run start`
  : `${dataPreparation}${dataEnvironment}PORT=${testPort} npm run dev`;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  fullyParallel: false,
  // The prototype deliberately uses one isolated JSON store and one Next dev
  // server. A single worker keeps route compilation and mutation order
  // deterministic during the competition evidence run.
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'artifacts/playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: `http://127.0.0.1:${testPort}`,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: serverCommand,
    url: `http://127.0.0.1:${testPort}/login`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
