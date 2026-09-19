import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://127.0.0.1:3000',
  },
  webServer: [{
    command: 'pnpm dev --hostname 127.0.0.1',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
  }, {
    command: 'pnpm exec vite --config tests/e2e/fixtures/vite.config.ts --host 127.0.0.1 --port 3101',
    url: 'http://127.0.0.1:3101/tests/e2e/fixtures/index.html',
    reuseExistingServer: !process.env.CI,
  }],
})
