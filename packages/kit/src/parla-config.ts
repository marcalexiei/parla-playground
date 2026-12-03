import { defineConfig } from '@parlajs/compiler';
import { icu } from '@parlajs/format-icu';
import { mf2 } from '@parlajs/format-mf2';

export const catalog = (file: string): string => `../../packages/kit/locales/{locale}/${file}.json`;

export const formats = { icu, mf2 };

export const locales = {
  locales: ['en', 'it', 'de', 'es', 'ar', 'ru', 'ja', 'zh'],
  // Spanish falls back to Italian; the others to English.
  fallbacks: { es: ['it'] },
  sourceLocale: 'en',
};

/** Every app's config: the same catalogs, typed on its own adapter. */
export const parlaConfig = (runtime: string): ReturnType<typeof defineConfig> =>
  defineConfig({
    ...locales,
    outDir: 'src/parla',
    runtime,
    formats,
    functions: { relative: 'number' },
    markup: ['strong', 'code', 'br'],
    namespaces: {
      shell: { format: 'icu', path: catalog('shell') },
      pluralsIcu: { format: 'icu', path: catalog('plurals-icu') },
      pluralsMf2: { format: 'mf2', path: catalog('plurals-mf2') },
      select: { format: 'mf2', path: catalog('select') },
      formatting: { format: 'mf2', path: catalog('formatting') },
      richText: { format: 'icu', path: catalog('rich-text') },
      lazy: { format: 'icu', path: catalog('lazy') },
      fallbacks: { format: 'icu', path: catalog('fallbacks') },
      checkout: { format: 'mf2', path: catalog('checkout') },
      account: { format: 'icu', path: catalog('account') },
    },
  });
