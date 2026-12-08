import { defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  test: { environment: 'jsdom', globals: true, include: ['tests/**/*.test.{ts,tsx}'], maxWorkers: 2 },
})
