import { highlight } from '@playground/kit/highlight.ts';
import type { Line } from '@playground/kit/highlight.ts';
import { For, Show } from 'solid-js';
import type { Element } from 'solid-js';

function Tokens(props: { readonly line: Line }): Element {
  return (
    <For each={props.line.tokens}>
      {({ kind, text }) => (kind ? <span class={`tok-${kind}`}>{text}</span> : text)}
    </For>
  );
}

export function Code(props: { readonly source: string }): Element {
  return (
    <pre class="code" dir="ltr" translate="no">
      <code>
        <For each={highlight(props.source)}>
          {(line) => (
            <span>
              <Show when={line.error} fallback={<Tokens line={line} />}>
                <span class="error-line">
                  <Tokens line={line} />
                </span>
                {'\n'}
                <span class="error-message">{line.error}</span>
              </Show>
              {'\n'}
            </span>
          )}
        </For>
      </code>
    </pre>
  );
}
