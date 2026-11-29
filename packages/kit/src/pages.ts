/** Every app's pages, in the order of the nav. */
export const paths = {
  home: '/',
  plurals: '/plurals',
  select: '/select',
  formatting: '/formatting',
  richText: '/rich-text',
  lazy: '/lazy',
  fallbacks: '/fallbacks',
  typedProps: '/typed-props',
  sharedPackage: '/shared-package',
  typeErrors: '/type-errors',
} as const;

export type PageId = keyof typeof paths;

export const pageIds = Object.keys(paths) as Array<PageId>;

export const pageHref = (id: PageId): string => `#${paths[id]}`;
