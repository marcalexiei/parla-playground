import type { Store } from '@playground/kit/store.ts';
import { useSyncExternalStore } from 'react';

type Readable<State> = Pick<Store<State>, 'get' | 'subscribe'>;

/** What `select` picks from a store, re-rendering when that changes. */
export const useStore = <State, Selected>(
  { get, subscribe }: Readable<State>,
  select: (state: State) => Selected,
): Selected => useSyncExternalStore(subscribe, () => select(get()));
