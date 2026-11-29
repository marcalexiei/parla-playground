import { createParla, matchLocale } from '@parlajs/svelte';
import { preferredLocales } from '@playground/kit/locale.ts';
import { relative } from '@playground/kit/relative.ts';

import { br, code, strong } from './markup.svelte';
import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(preferredLocales(), catalog.locales, catalog.sourceLocale),
  // The config's `functions`: `{$days :relative unit=day}`.
  functions: { relative },
  // The config's `markup`: tags a call may leave out.
  markup: {
    strong: (children) => ({ snippet: strong, children }),
    code: (children) => ({ snippet: code, children }),
    br: (children) => ({ snippet: br, children }),
  },
});
