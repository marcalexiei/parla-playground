import { defineConfig } from '@parlajs/compiler';
import { catalog, formats, locales } from '@showcase/kit/parla-config.ts';

/** Only what the hero shows, on core alone. */
export default defineConfig({
  ...locales,
  outDir: 'src/parla',
  runtime: '@parlajs/core',
  formats,
  namespaces: {
    pluralsIcu: { format: 'icu', path: catalog('plurals-icu') },
    checkout: { format: 'mf2', path: catalog('checkout') },
  },
});
