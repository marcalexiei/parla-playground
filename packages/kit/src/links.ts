import { INDEX_PORT } from './adapters.ts';

/** The index: the folder above a built app's, but another server in dev. */
export const indexHref = import.meta.env.DEV ? `http://localhost:${INDEX_PORT}/` : '../';
