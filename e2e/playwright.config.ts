import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const CI = process.env.CI !== undefined;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 2 : 0,
  reporter: CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: `http://localhost:${String(PORT)}/`,
    // The apps pick the browser's language.
    locale: 'en-US',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // The built `dist/`, as GitHub Pages serves it: `pnpm build` first.
  webServer: {
    command: `pnpm --filter index preview --port ${String(PORT)} --strictPort`,
    url: `http://localhost:${String(PORT)}/`,
    // A server left from an earlier run would serve an older build.
    reuseExistingServer: false,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
