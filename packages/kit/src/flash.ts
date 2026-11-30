import type { Parla } from '@parlajs/core';

import { lab } from './lab.ts';

/** How long after a switch lands a text change still counts as the switch's. */
const WINDOW_MS = 400;

let armedUntil = 0;

function flash(elements: ReadonlySet<Element>): void {
  for (const element of elements) {
    // Its own: the header's is dark, as its text is white.
    const color = getComputedStyle(element).getPropertyValue('--flash').trim();
    // One keyframe: the animation runs back to the element's own background.
    element.animate([{ backgroundColor: color, offset: 0 }], {
      duration: 1400,
      easing: 'ease-out',
    });
  }
}

function onMutations(mutations: ReadonlyArray<MutationRecord>): void {
  if (performance.now() > armedUntil || !lab.get().highlight) {
    return;
  }
  const changed = new Set<Element>();
  for (const { type, target } of mutations) {
    const element = type === 'characterData' ? target.parentElement : target;
    if (element instanceof Element && !element.closest('[data-no-flash]')) {
      changed.add(element);
    }
  }
  flash(changed);
}

/** Highlights the text a locale switch changes. */
export function startFlash(parla: Pick<Parla, 'subscribe'>): void {
  new MutationObserver(onMutations).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  });
  parla.subscribe(() => {
    armedUntil = performance.now() + WINDOW_MS;
  });
}
