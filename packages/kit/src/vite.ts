import { parla } from '@parlajs/compiler/vite';
import type { Plugin, PluginOption, UserConfig } from 'vite';

import { adapters, INDEX_PORT } from './adapters.ts';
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

const DOCS = 'https://parlajs.github.io/parla/';

/** The site's bar, in the docs header's order, on the index and every app: `app` is unset on the index. */
export function siteBar(app?: AdapterId): Plugin {
  let dev = false;
  const index = (): string => {
    if (!app) {
      return './';
    }
    return dev ? `http://localhost:${INDEX_PORT}/` : '../';
  };
  // The apps are dark whatever the system's scheme.
  const logo = app
    ? '<img src="logo-dark.svg" alt="Parla" width="81" height="32" />'
    : '<picture><source media="(prefers-color-scheme: dark)" srcset="logo-dark.svg" /><img src="logo.svg" alt="Parla" width="81" height="32" /></picture>';
  return {
    name: 'showcase:site-bar',
    configResolved({ command }): void {
      dev = command === 'serve';
    },
    transformIndexHtml: () => [
      {
        tag: 'header',
        attrs: { class: 'site-bar' },
        injectTo: 'body-prepend',
        children: `<a class="logo" href="${DOCS}">${logo}</a>
<nav aria-label="Parla">
  <a href="https://github.com/parlajs/parla">GitHub</a>
  <a href="${DOCS}">Docs</a>
  <a href="${index()}" aria-current="${app ? 'true' : 'page'}">Showcase</a>
  <a href="${DOCS}blog/">Blog</a>
</nav>`,
      },
    ],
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
  plugins: [parla(), chunkLog(), siteBar(id), framework],
  server: { port: adapters[id].port, strictPort: true },
});
