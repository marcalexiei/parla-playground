export interface Source {
  readonly label: string;
  readonly load: () => Promise<string> | string;
}

type Raw = Record<string, () => Promise<string>>;

const appCatalogs: Raw = import.meta.glob<string>('../locales/*/*.json', {
  query: '?raw',
  import: 'default',
});
const uiCatalogs: Raw = import.meta.glob<string>('../../ui/locales/*/*.json', {
  query: '?raw',
  import: 'default',
});

/** A fixed text, such as a note that a file is missing. */
const textSource = (label: string, text: string): Source => ({ label, load: () => text });

/** A file of this repo, imported as text when its tab opens. */
export const fileSource = (label: string, load: () => Promise<{ default: string }>): Source => ({
  label,
  load: async (): Promise<string> => {
    const file = await load();
    return file.default;
  },
});

const pick = (files: Raw, label: string, suffix: string): Source => {
  const load = Object.entries(files).find(([path]) => path.endsWith(suffix))?.[1];
  return load ? { label, load } : textSource(label, `// ${suffix} not found`);
};

/** The English catalog and, unless it is English, the current locale's, after its base language's. */
export function catalogSources(
  file: string,
  locale: string,
  owner: 'app' | 'ui' = 'app',
): Array<Source> {
  const files = owner === 'app' ? appCatalogs : uiCatalogs;
  const [base = locale] = locale.split('-');
  const locales = [...new Set(['en', base, locale])];
  return locales.map((shown) => pick(files, `${shown}/${file}.json`, `/${shown}/${file}.json`));
}

/** What `parla build` wrote for a namespace's types, among the app's `namespaces/*.d.ts`. */
export const typesSource = (files: Raw, namespace: string): Source =>
  pick(files, `${namespace}.d.ts`, `/${namespace}.d.ts`);
