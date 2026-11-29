import type { Namespace } from '@parlajs/core';

import { withCause } from './lab.ts';
import { pageHref, pageIds, paths } from './pages.ts';
import type { PageId } from './pages.ts';
import { createStore } from './store.ts';
import type { Store } from './store.ts';

export interface Route<Module> {
  /** Loaded with the page's code, before the page shows: it never suspends on them. */
  readonly namespaces: ReadonlyArray<Namespace>;
  readonly page: () => Promise<Module>;
}

/** A page for every scenario, so no app lacks one. */
export type Routes<Module> = Readonly<Record<PageId, Route<Module>>>;

export interface RouterState<Module> {
  readonly id: PageId;
  /** The module of the page on screen. */
  readonly page: Module;
  /** The route being loaded, if any; the current page stays until it is ready. */
  readonly pending: PageId | null;
}

export interface Router<Module> extends Pick<Store<RouterState<Module>>, 'get' | 'subscribe'> {
  /** Loads the first route; resolves once it can render. */
  readonly start: () => Promise<void>;
}

const idOf = (hash: string): PageId => pageIds.find((id) => pageHref(id) === hash) ?? 'home';

export function createRouter<Module>(
  parla: { readonly load: (namespaces: ReadonlyArray<Namespace>) => Promise<unknown> },
  routes: Routes<Module>,
): Router<Module> {
  const store = createStore<RouterState<Module> | null>(null);
  let token = 0;

  /** The route loader: the page's code and its namespaces, in parallel. */
  const load = async (id: PageId): Promise<Module> => {
    const { namespaces, page } = routes[id];
    const [module] = await withCause(`route ${paths[id]}`, async () =>
      Promise.all([page(), namespaces.length > 0 ? parla.load(namespaces) : undefined]),
    );
    return module;
  };

  const navigate = async (): Promise<void> => {
    const id = idOf(location.hash);
    token += 1;
    const mine = token;
    const current = store.get();
    if (current) {
      store.set({ ...current, pending: id });
    }
    const page = await load(id);
    if (mine === token) {
      store.set({ id, page, pending: null });
      globalThis.scrollTo({ top: 0 });
    }
  };

  return {
    get: (): RouterState<Module> => {
      const state = store.get();
      if (!state) {
        throw new Error('router.start() first');
      }
      return state;
    },
    subscribe: store.subscribe,
    start: async (): Promise<void> => {
      globalThis.addEventListener('hashchange', () => {
        void navigate();
      });
      await navigate();
    },
  };
}
