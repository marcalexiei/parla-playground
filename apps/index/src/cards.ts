import type { PageId } from '@showcase/kit/pages.ts';

/** Each page's description, in HTML. */
export const cards: Record<PageId, string> = {
  home: 'Each page is one scenario, with the component and the catalog that drive it.',
  plurals: 'The same messages in ICU and in MessageFormat 2.',
  select: 'A branch’s params are required only with its key.',
  formatting: 'Values format through <code>Intl</code> in the current locale.',
  richText: 'Tags become <span class="framework-name">React</span> elements.',
  lazy: 'This page’s namespace loaded in the route loader.',
  fallbacks: 'German is partial, and Spanish lacks a few keys.',
  components: 'Each component calls <code>useParla</code> for the namespace it reads.',
  sharedPackage: '<code>packages/ui</code> owns and builds <code>common</code>.',
  typeErrors: 'Each error is real: TypeScript checks this file.',
};
