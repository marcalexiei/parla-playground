import { createParla, matchLocale } from '@parlajs/solid';

import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(navigator.languages, catalog.locales, catalog.sourceLocale),
  markup: { strong: (children) => <strong>{children}</strong> },
});
