import { adapters, INDEX_PORT } from './adapters.ts';
import type { AdapterId } from './adapters.ts';
import { pageHref } from './pages.ts';
import type { PageId } from './pages.ts';

export const docsHref = 'https://parlajs.github.io/parla/';

// In dev, the host this page came from, so the links work from another device too.
const devServer = (port: number): string => `${location.protocol}//${location.hostname}:${port}/`;

/** The index: the folder above a built app's, but another server in dev. */
export const indexHref = import.meta.env.DEV ? devServer(INDEX_PORT) : '../';

/** A page in another adapter's app. */
export const adapterHref = (id: AdapterId, page: PageId): string =>
  (import.meta.env.DEV ? devServer(adapters[id].port) : `../${id}/`) + pageHref(page);
