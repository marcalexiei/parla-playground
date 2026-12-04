import { parla } from '@parlajs/compiler/vite';
import type { Plugin, PluginOption, UserConfig } from 'vite';

import { adapters } from './adapters.ts';
import type { AdapterId } from './adapters.ts';

const NAMESPACE_MODULE = /\/src\/parla\/namespaces\/[^/]+\.js$/;
const LOADER = /"(?<locale>[^"]+)": \(\) => import\((?<path>"[^"]+")\)/g;

/** Routes each generated chunk loader through `globalThis.__parlaChunk`, which delays and logs it. */
function chunkLog(): Plugin {
  return {
    name: 'showcase:chunk-log',
    transform(code, id): string | null {
      if (!NAMESPACE_MODULE.test(id.split('?')[0] ?? id)) {
        return null;
      }
      const name = JSON.stringify(/name: "(?<name>[^"]+)"/.exec(code)?.groups?.name);
      return code.replaceAll(
        LOADER,
        `"$<locale>": () => (globalThis.__parlaChunk ?? ((n, l, f) => f()))(${name}, "$<locale>", () => import($<path>))`,
      );
    },
  };
}

/** Relative to the folder of each Vite config in `apps/`. */
export const publicDir = '../../packages/kit/public';

/** The Vite config of an app in `apps/`. */
export const appConfig = (id: AdapterId, framework: PluginOption): UserConfig => ({
  // Relative, so the build works under any GitHub Pages path; routes live in the hash.
  base: './',
  publicDir,
  build: { outDir: `../../dist/${id}`, emptyOutDir: true },
  plugins: [parla(), chunkLog(), framework],
  server: { host: true, port: adapters[id].port, strictPort: true },
});
