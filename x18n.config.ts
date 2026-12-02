import parla from '@parlajs/x18n-plugin';
import { defineConfig } from '@x18n/cli';

export default defineConfig({
  sourceLocale: 'en',
  locales: ['en', 'it', 'de', 'fur', 'ar', 'ru', 'ja', 'zh'],
  // Parla fills a missing key from English at build time, so a partial locale is not broken.
  localeFallbacks: { it: 'en', de: 'en', fur: 'it', ar: 'en', ru: 'en', ja: 'en', zh: 'en' },
  resources: [
    { pattern: 'packages/kit/locales/{locale}/{namespace}.json' },
    { pattern: 'packages/ui/locales/{locale}/{namespace}.json' },
  ],
  // Parla keys are dotted paths inside a namespace, never `ns.key`.
  namespace: { separator: ':' },
  plugins: [parla()],
  usage: {
    include: ['apps/*/src/**/*.{ts,tsx}', 'packages/*/src/**/*.{ts,tsx}'],
    exclude: ['**/src/parla/**'],
  },
});
