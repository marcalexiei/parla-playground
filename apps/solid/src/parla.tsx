import { createParla, matchLocale } from '@parlajs/solid';
import { preferredLocales } from '@playground/kit/locale.ts';
import { relative } from '@playground/kit/relative.ts';

import { catalog } from './parla/catalog.js';

export const parla = createParla({
  catalog,
  locale: matchLocale(preferredLocales(), catalog.locales, catalog.sourceLocale),
  // The config's `functions`: `{$days :relative unit=day}`.
  functions: { relative },
  // The config's `markup`: tags a call may leave out.
  markup: {
    strong: (children) => <strong>{children}</strong>,
    code: (children) => <code dir="ltr">{children}</code>,
    br: () => <br />,
  },
});
