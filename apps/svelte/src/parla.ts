import { createParla, matchLocale } from '@parlajs/svelte';

import { strong } from './markup.svelte';
import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(navigator.languages, catalog.locales, catalog.sourceLocale),
  markup: { strong: (children) => ({ snippet: strong, children }) },
});
