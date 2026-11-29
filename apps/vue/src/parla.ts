import { createParla, matchLocale } from '@parlajs/vue';
import { preferredLocales } from '@playground/kit/locale.ts';
import { relative } from '@playground/kit/relative.ts';
import { h } from 'vue';

import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(preferredLocales(), catalog.locales, catalog.sourceLocale),
  // The config's `functions`: `{$days :relative unit=day}`.
  functions: { relative },
  // The config's `markup`: tags a call may leave out.
  markup: {
    strong: (children) => h('strong', [children]),
    code: (children) => h('code', { dir: 'ltr' }, [children]),
    br: () => h('br'),
  },
});
