import type { Source } from '@playground/kit/sources.ts';
import { children, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { CodePanel } from './code/CodePanel.jsx';

/** One scenario page: what it shows, the live demo, and the code behind it. */
export function Scenario(props: {
  readonly title: Element;
  readonly intro: Element;
  readonly sources: ReadonlyArray<Source>;
  readonly children?: Element;
}): Element {
  const demo = children(() => props.children);
  return (
    <article class="scenario">
      <h1>{props.title}</h1>
      <p class="intro">{props.intro}</p>
      <Show when={demo.toArray().length > 0}>
        <div class="demo">{demo()}</div>
      </Show>
      <CodePanel sources={props.sources} />
    </article>
  );
}
