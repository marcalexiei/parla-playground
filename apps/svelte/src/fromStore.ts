import type { Store } from '@playground/kit/store.ts';
import { createSubscriber } from 'svelte/reactivity';

/** A store whose `current` is reactive. */
export function fromStore<State>(store: Pick<Store<State>, 'get' | 'subscribe'>): {
  readonly current: State;
} {
  const subscribe = createSubscriber(store.subscribe);
  return {
    get current(): State {
      subscribe();
      return store.get();
    },
  };
}
