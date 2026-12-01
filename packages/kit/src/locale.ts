import { direction } from '@parlajs/core';
import type { Locale, Parla } from '@parlajs/core';

import { lab, updateLab, withCause } from './lab.ts';

// Names `Intl` lacks: Sappada's private-use tag, and Friulian, which browsers' ICU data omits.
const NAMES: Record<string, Partial<Record<string, string>>> = {
  '*': { 'de-IT-x-sappada': 'Plodarisch', fur: 'Furlan' },
  'de-IT-x-sappada': { en: 'englisch', it: 'bèlsch', de: 'taitsch' },
  en: { fur: 'Friulian' },
  it: { 'de-IT-x-sappada': 'sappadino', fur: 'friulano' },
  de: { fur: 'Friaulisch' },
  ar: { fur: 'الفريلايان' },
  fur: {
    en: 'inglês',
    it: 'talian',
    de: 'todesc',
    'de-IT-x-sappada': 'sapadin',
    fur: 'furlan',
    ar: 'arap',
  },
};

/** `locale`'s name in `inLocale`, e.g. "Deutsch" or "tedesco". */
export function localeName(locale: string, inLocale: string = locale): string {
  const name =
    NAMES[inLocale]?.[locale] ??
    NAMES['*']?.[locale] ??
    new Intl.DisplayNames([inLocale], { type: 'language' }).of(locale) ??
    locale;
  return name.charAt(0).toLocaleUpperCase(inLocale) + name.slice(1);
}

export const milliseconds = (locale: string, ms: number): string =>
  new Intl.NumberFormat(locale, { style: 'unit', unit: 'millisecond' }).format(ms);

export const seconds = (locale: string, value: number): string =>
  new Intl.NumberFormat(locale, { style: 'unit', unit: 'second' }).format(value);

/** The saved locale, if any, then the browser's. */
export function preferredLocales(): ReadonlyArray<string> {
  try {
    const saved = localStorage.getItem('locale');
    return saved ? [saved, ...navigator.languages] : navigator.languages;
  } catch {
    return navigator.languages;
  }
}

/** Keeps `<html lang dir>` and the saved locale in step with Parla's. */
export function startLocaleSync(parla: Pick<Parla, 'locale' | 'subscribe'>): void {
  const sync = (): void => {
    const root = document.documentElement;
    root.lang = parla.locale;
    root.dir = direction(parla.locale);
    try {
      localStorage.setItem('locale', parla.locale);
    } catch {
      // Private mode: the choice lasts this visit only.
    }
  };
  parla.subscribe(sync);
  sync();
}

/** `switchLocale`, with the target kept in the lab store while its chunks load. */
export async function switchLocale(
  parla: Pick<Parla, 'locale' | 'switchLocale'>,
  locale: Locale,
): Promise<void> {
  updateLab({ switching: locale === parla.locale ? null : locale });
  try {
    await withCause(`switchLocale("${locale}")`, async () => parla.switchLocale(locale));
  } finally {
    if (lab.get().switching === locale) {
      updateLab({ switching: null });
    }
  }
}
