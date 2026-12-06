import { defineConfig, devices } from '@playwright/test';

// Local run: builds are served by `vite preview`.
// Live run:  BASE_URL=https://<StudentID>.freedev.app npm run test:e2e
const BASE_URL = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  retries: BASE_URL ? 1 : 0, // the free host is sometimes slow
  reporter: [['list']],
  use: {
    baseURL: BASE_URL ?? 'http://localhost:4173',
    // Uses the Chrome already installed on the machine — no browser download needed.
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --port 4173 --strictPort',
        url: 'http://localhost:4173',
        reuseExistingServer: true,
      },
});
