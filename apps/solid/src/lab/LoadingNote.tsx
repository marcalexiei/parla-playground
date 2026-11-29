import { countFallback } from '@playground/kit/lab.ts';
import { onSettled } from 'solid-js';
import type { Element } from 'solid-js';

/** A `<Loading>` fallback that counts itself when it shows during a locale switch. */
export function LoadingNote(props: { readonly children: Element }): Element {
  onSettled(countFallback);
  return (
    <div class="loading" role="status">
      <span class="spinner" aria-hidden="true" />
      {props.children}
    </div>
  );
}
