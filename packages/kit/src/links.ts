import { adapters, INDEX_PORT } from './adapters.ts';
import type { AdapterId } from './adapters.ts';
import { pageHref } from './pages.ts';
import type { PageId } from './pages.ts';

/** The index: the folder above a built app's, but another server in dev. */
export const indexHref = import.meta.env.DEV ? `http://localhost:${INDEX_PORT}/` : '../';

/** A page in another adapter's app. */
export const adapterHref = (id: AdapterId, page: PageId): string =>
  (import.meta.env.DEV ? `http://localhost:${adapters[id].port}/` : `../${id}/`) + pageHref(page);
