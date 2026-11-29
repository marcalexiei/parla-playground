import type { Store } from '@playground/kit/store.ts';
import { onScopeDispose, shallowRef } from 'vue';
import type { ShallowRef } from 'vue';

/** A store as a ref. */
export function fromStore<State>(
  store: Pick<Store<State>, 'get' | 'subscribe'>,
): Readonly<ShallowRef<State>> {
  const state = shallowRef(store.get());
  onScopeDispose(
    store.subscribe(() => {
      state.value = store.get();
    }),
  );
  return state;
}
