/// <reference types="vitest/config" />
import { resolve } from 'node:path'

import { metricTwins } from '@adrienlcp/styles/metric-twins'
import { themePreferencePlugin } from '@adrienlcp/theme-preference/vite'
import optimizeLocales from '@react-aria/optimize-locales-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

import { webAppManifest } from './src/infrastructure/pwa/web-app-manifest.ts'
import { REGIONAL_LOCALES } from './src/presentation/i18n/regional-locales.ts'
import { themeStore } from './src/theme.ts'

export default defineConfig({
  // Absolute, not './': a relative base resolves the assets of a reload on a
  // nested route against that route's folder, and every nested route breaks.
  base: '/',
  css: {
    // Rubik's fallback faces are written by hand in `_fonts.sass`: only their
    // local sources are widened to the fonts a phone has in Arial's place.
    postcss: { plugins: [metricTwins()] }
  },
  plugins: [
    react({ compiler: { reportDiagnostics: true } }),
    {
      ...optimizeLocales.vite({ locales: Object.values(REGIONAL_LOCALES) }),
      enforce: 'pre'
    },
    themePreferencePlugin(themeStore),
    VitePWA({
      filename: 'service-worker.ts',
      injectManifest: {
        // Link previews fetch it; the app never draws it.
        globIgnores: ['og-image.png'],
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest}'],
        // One classic script: the worker imports nothing at runtime, and the
        // 'es' build passes Rolldown the deprecated inlineDynamicImports.
        rollupFormat: 'iife'
      },
      injectRegister: false,
      manifest: webAppManifest,
      registerType: 'prompt',
      srcDir: 'src/service-worker',
      strategies: 'injectManifest'
    })
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  server: {
    port: 5540,
    strictPort: true
  },
  test: {
    coverage: {
      exclude: ['**/*.test.{ts,tsx}', '**/*.d.ts'],
      include: ['src/**/*.{ts,tsx}'],
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary']
    }
  }
})
