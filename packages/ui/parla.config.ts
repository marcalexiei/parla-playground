import { defineConfig } from '@parlajs/compiler';

// The owner fixes the locales: an app may have fewer, not more.
export default defineConfig({
  locales: ['en', 'it', 'de', 'fur', 'ar', 'ru', 'ja', 'zh'],
  fallbacks: { fur: ['it'] },
  sourceLocale: 'en',
  outDir: 'src/parla',
  // No adapter's: each types the one namespace with its own rich text.
  runtime: '@parlajs/core',
  namespaces: {
    common: { format: 'icu', path: 'locales/{locale}/common.json' },
  },
});
