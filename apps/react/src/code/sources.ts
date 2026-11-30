import { typesSource as typesIn } from '@showcase/kit/sources.ts';
import type { Source } from '@showcase/kit/sources.ts';

const types = import.meta.glob<string>('../parla/namespaces/*.d.ts', {
  query: '?raw',
  import: 'default',
});

/** What `parla build` wrote for a namespace's types in this app. */
export const typesSource = (namespace: string): Source => typesIn(types, namespace);
