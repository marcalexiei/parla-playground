export interface Adapter {
  readonly name: string;
  readonly status: string;
  /** The app's dev server. */
  readonly port: number;
}

/** Every adapter, by its folder in `apps/` and `dist/`: the index lists them, each app reads its own. */
export const adapters = {
  react: { name: 'React', status: 'Public adapter', port: 5174 },
  solid: { name: 'Solid', status: 'Prototype adapter', port: 5175 },
  svelte: { name: 'Svelte', status: 'Prototype adapter', port: 5176 },
  vue: { name: 'Vue', status: 'Prototype adapter', port: 5177 },
} as const satisfies Record<string, Adapter>;

export type AdapterId = keyof typeof adapters;

export const INDEX_PORT = 5173;
