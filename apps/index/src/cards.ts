import type { PageId } from '@showcase/kit/pages.ts';

interface Card {
  /** Its Lucide icon. */
  readonly icon: string;
  /** HTML. */
  readonly text: string;
}

export const cards: Record<PageId, Card> = {
  home: {
    icon: 'layout-grid',
    text: 'Each page is one scenario, with the component and the catalog that drive it.',
  },
  plurals: { icon: 'list-ordered', text: 'The same messages in ICU and in MessageFormat 2.' },
  select: { icon: 'split', text: 'A branch’s params are required only with its key.' },
  formatting: {
    icon: 'calendar-days',
    text: 'Values format through <code>Intl</code> in the current locale.',
  },
  richText: {
    icon: 'type',
    text: 'Tags become <span class="framework-name">React</span> elements.',
  },
  lazy: { icon: 'download', text: 'This page’s namespace loaded in the route loader.' },
  fallbacks: { icon: 'languages', text: 'German is partial, and Friulian lacks a few keys.' },
  components: {
    icon: 'component',
    text: 'Each component calls <code>useParla</code> for the namespace it reads.',
  },
  sharedPackage: {
    icon: 'package',
    text: '<code>packages/ui</code> owns and builds <code>common</code>.',
  },
  typeErrors: {
    icon: 'spell-check',
    text: 'Each error is real: TypeScript checks this file.',
  },
};
