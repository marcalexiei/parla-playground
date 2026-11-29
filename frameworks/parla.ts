import { defineConfig } from '@parlajs/compiler';

/** Every framework app's config: the same catalogs, the types on its own adapter. */
export const config = (runtime: string): ReturnType<typeof defineConfig> =>
  defineConfig({
    locales: ['en', 'it', 'ar'],
    sourceLocale: 'en',
    outDir: 'src/parla',
    runtime,
    markup: ['strong'],
    namespaces: {
      shop: { format: 'icu', path: '../../frameworks/locales/{locale}/shop.json' },
      reviews: { format: 'icu', path: '../../frameworks/locales/{locale}/reviews.json' },
    },
  });
