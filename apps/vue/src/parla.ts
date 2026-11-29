import { createParla, matchLocale } from '@parlajs/vue';
import { h } from 'vue';

import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(navigator.languages, catalog.locales, catalog.sourceLocale),
  markup: { strong: (children) => h('strong', [children]) },
});
