import type { MessageFunction } from '@parlajs/core';

/** The config's custom function: `{$days :relative unit=day}`. */
export const relative: MessageFunction = ({ value, options, locales }) =>
  // `locales` ends in a fallback browsers have data for: they lack `fur`.
  new Intl.RelativeTimeFormat(locales, { numeric: 'auto' }).format(
    Number(value),
    (options.unit ?? 'day') as Intl.RelativeTimeFormatUnit,
  );
