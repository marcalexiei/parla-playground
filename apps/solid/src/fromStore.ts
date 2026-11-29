import type { Store } from '@playground/kit/store.ts';
import { createSignal, onCleanup } from 'solid-js';
import type { Accessor } from 'solid-js';

/** A store as an accessor. */
export function fromStore<State>(store: Pick<Store<State>, 'get' | 'subscribe'>): Accessor<State> {
  const [state, setState] = createSignal<{ readonly value: State }>({ value: store.get() });
  onCleanup(
    store.subscribe(() => {
      setState({ value: store.get() });
    }),
  );
  return () => state().value;
}
