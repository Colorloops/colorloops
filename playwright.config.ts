import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  use: {
    baseURL: 'http://127.0.0.1:3000',
  },
  webServer: [{
    command: 'pnpm dev --hostname 127.0.0.1',
    env: { NEXT_PUBLIC_SITE_URL: 'https://colorloops.app', NEXT_PUBLIC_COMPANION_URL: 'https://ai.colorloops.app' },
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: false,
  }, {
    command: 'pnpm exec vite --config tests/e2e/fixtures/vite.config.ts --host 127.0.0.1 --port 3101',
    url: 'http://127.0.0.1:3101/tests/e2e/fixtures/index.html',
    reuseExistingServer: !process.env.CI,
  }],
})
