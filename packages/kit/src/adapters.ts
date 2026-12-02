export interface Adapter {
  readonly name: string;
  /** The app's dev server. */
  readonly port: number;
}

/** Every adapter, by its folder in `apps/` and `dist/`: the index lists them, each app reads its own. */
export const adapters = {
  react: { name: 'React', port: 5174 },
  solid: { name: 'Solid', port: 5175 },
  svelte: { name: 'Svelte', port: 5176 },
  vue: { name: 'Vue', port: 5177 },
} as const satisfies Record<string, Adapter>;

export type AdapterId = keyof typeof adapters;

export const adapterIds = Object.keys(adapters) as Array<AdapterId>;

export const INDEX_PORT = 5173;
