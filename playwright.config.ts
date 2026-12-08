import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/browser', workers: 1, timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:4317', headless: true },
  webServer: { command: 'node scripts/browser-server.mjs', url: 'http://127.0.0.1:4317', reuseExistingServer: false, timeout: 30_000 },
})
