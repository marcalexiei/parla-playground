import { highlight } from '@showcase/kit/highlight.ts';
import type { Line } from '@showcase/kit/highlight.ts';
import { For, Show } from 'solid-js';
import type { Element } from 'solid-js';

function Tokens(props: { readonly line: Line }): Element {
  return (
    <For each={props.line.tokens}>
      {({ kind, text }) => (kind ? <span class={`tok-${kind}`}>{text}</span> : text)}
    </For>
  );
}

export function Code(props: { readonly label: string; readonly source: string }): Element {
  return (
    <pre class="code" dir="ltr" translate="no">
      <code>
        <For each={highlight(props.source, props.label)}>
          {(line) => (
            <>
              <span class={line.parla ? 'parla-line' : undefined}>
                <Show when={line.error} fallback={<Tokens line={line} />}>
                  <span class="error-line">
                    <Tokens line={line} />
                  </span>
                </Show>
                {'\n'}
              </span>
              <Show when={line.error}>
                <span class="error-message">{line.error}</span>
                {'\n'}
              </Show>
            </>
          )}
        </For>
      </code>
    </pre>
  );
}
