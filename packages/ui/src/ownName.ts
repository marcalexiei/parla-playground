// `Intl` has no name for a private-use tag, nor browsers for Friulian.
const OWN_NAMES: Partial<Record<string, string>> = {
  'de-IT-x-sappada': 'Plodarisch',
  fur: 'Furlan',
};

/** Each locale in its own language: what a reader looks for. */
export const ownName = (locale: string): string => {
  const known = OWN_NAMES[locale];
  if (known !== undefined) {
    return known;
  }
  const name = new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale;
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
};
