/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { CSP } from './csp.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Never inline assets as data: URLs — the CSP in .htaccess allows fonts from 'self' only,
    // and the Kazakh-letter font subset (cyrillic-ext) is small enough to be inlined otherwise.
    assetsInlineLimit: 0,
  },
  // Same CSP as on the host, so e2e test E07 catches violations locally (review #4).
  preview: {
    headers: { 'Content-Security-Policy': CSP },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/unit/setup.ts'],
    restoreMocks: true,
  },
})
