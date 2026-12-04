import type { Locale } from '@parlajs/core';

import { createStore } from './store.ts';

interface Chunk {
  readonly id: number;
  readonly namespace: string;
  readonly locale: string;
  /** What asked for it: a route, `switchLocale`, or a component waiting in `useParla`. */
  readonly cause: string;
  /** Milliseconds it took; unset while it loads. */
  readonly ms?: number;
  readonly failed?: boolean;
}

export interface LabState {
  readonly chunks: ReadonlyArray<Chunk>;
  /** Seconds added before every chunk fetch, to make loading visible. */
  readonly delay: number;
  readonly highlight: boolean;
  /** The locale `switchLocale` is loading, if any. */
  readonly switching: Locale | null;
  /** Loading fallbacks that mounted while a locale switch was loading: Parla keeps this at 0. */
  readonly fallbacksWhileSwitching: number;
}

export const DELAYS = [0, 1, 2, 3];

export const lab = createStore<LabState>({
  chunks: [],
  delay: 0,
  highlight: true,
  switching: null,
  fallbacksWhileSwitching: 0,
});

export function updateLab(patch: Partial<LabState>): void {
  lab.set({ ...lab.get(), ...patch });
}

/** For a loading fallback to call when it mounts. */
export function countFallback(): void {
  const { switching, fallbacksWhileSwitching } = lab.get();
  if (switching) {
    updateLab({ fallbacksWhileSwitching: fallbacksWhileSwitching + 1 });
  }
}

/** Whether any of `chunks` is still being fetched. */
export const isLoading = (chunks: ReadonlyArray<Chunk>): boolean =>
  chunks.some((chunk) => chunk.ms === undefined);

/** Empties the log, but for what is still loading. */
export function clearChunks(): void {
  updateLab({ chunks: lab.get().chunks.filter((chunk) => chunk.ms === undefined) });
}

let cause: string | undefined;

/** Runs `run`, crediting the chunk fetches it starts synchronously to `label`. */
export function withCause<Result>(label: string, run: () => Result): Result {
  const previous = cause;
  cause = label;
  try {
    return run();
  } finally {
    cause = previous;
  }
}

let nextId = 0;
const sleep = async (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

declare global {
  var __parlaChunk:
    | (<Module>(namespace: string, locale: string, load: () => Promise<Module>) => Promise<Module>)
    | undefined;
}

// Called by every generated loader, as `vite.ts` rewrites them.
globalThis.__parlaChunk = async <Module>(
  namespace: string,
  locale: string,
  load: () => Promise<Module>,
): Promise<Module> => {
  const id = nextId;
  nextId += 1;
  const started = performance.now();
  const finish = (failed: boolean): void => {
    const ms = Math.round(performance.now() - started);
    updateLab({
      chunks: lab.get().chunks.map((chunk) => (chunk.id === id ? { ...chunk, ms, failed } : chunk)),
    });
  };
  const entry = { id, namespace, locale, cause: cause ?? 'useParla' };
  // Deferred: a component waiting in `useParla` starts this during its render.
  queueMicrotask(() => {
    updateLab({ chunks: [...lab.get().chunks, entry] });
  });
  try {
    const { delay } = lab.get();
    if (delay > 0) {
      await sleep(delay * 1000);
    }
    const mod = await load();
    finish(false);
    return mod;
  } catch (error) {
    finish(true);
    throw error;
  }
};
