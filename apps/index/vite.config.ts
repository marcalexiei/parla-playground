import { adapters, INDEX_PORT } from '@playground/kit/adapters.ts';
import type { AdapterId } from '@playground/kit/adapters.ts';
import { publicDir } from '@playground/kit/vite.ts';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

/** Fills the page with the adapters: folders beside it once built, each on its own server in dev. */
function adapterList(): Plugin {
  let dev = false;
  const href = (id: AdapterId): string =>
    dev ? `http://localhost:${adapters[id].port}/` : `./${id}/`;
  return {
    name: 'playground:adapter-list',
    configResolved({ command }): void {
      dev = command === 'serve';
    },
    transformIndexHtml: (html) =>
      html
        .replace(
          '<!-- adapters -->',
          (Object.keys(adapters) as Array<AdapterId>)
            .map(
              (id) =>
                `<li><a href="${href(id)}"><strong>${adapters[id].name}</strong><span>${adapters[id].status}</span></a></li>`,
            )
            .join('\n        '),
        )
        .replace('%REACT_APP%', href('react')),
  };
}

export default defineConfig({
  base: './',
  publicDir,
  // The other apps build into folders of it.
  build: { outDir: '../../dist', emptyOutDir: false },
  plugins: [adapterList()],
  server: { port: INDEX_PORT, strictPort: true },
});
