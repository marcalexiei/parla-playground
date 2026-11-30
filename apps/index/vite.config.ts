import { parla } from '@parlajs/compiler/vite';
import { adapters, INDEX_PORT } from '@playground/kit/adapters.ts';
import type { AdapterId } from '@playground/kit/adapters.ts';
import { pageHref, pageIds } from '@playground/kit/pages.ts';
import { publicDir } from '@playground/kit/vite.ts';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

import shell from '../../packages/kit/locales/en/shell.json' with { type: 'json' };

const ids = Object.keys(adapters) as Array<AdapterId>;

const heads = (): string => ids.map((id) => `<th scope="col">${adapters[id].name}</th>`).join('');

/** Fills the page with the adapters: folders beside it once built, each on its own server in dev. */
function adapterLinks(): Plugin {
  let dev = false;
  const href = (id: AdapterId): string =>
    dev ? `http://localhost:${adapters[id].port}/` : `./${id}/`;
  const links = (): string =>
    ids
      .map(
        (id) =>
          `<li><a href="${href(id)}"><strong>${adapters[id].name}</strong><span>${adapters[id].status}</span></a></li>`,
      )
      .join('');
  const nav = (): string =>
    ids.map((id) => `<li><a href="${href(id)}">${adapters[id].name}</a></li>`).join('');
  // Each app's own link opens its overview.
  const rows = (): string =>
    pageIds
      .filter((page) => page !== 'home')
      .map((page) => {
        const title = shell.nav[page];
        const cells = ids.map(
          (id) =>
            `<td><a href="${href(id)}${pageHref(page)}" aria-label="${title} in ${adapters[id].name}"></a></td>`,
        );
        return `<tr><th scope="row">${title}</th>${cells.join('')}</tr>`;
      })
      .join('');
  return {
    name: 'playground:adapter-links',
    configResolved({ command }): void {
      dev = command === 'serve';
    },
    transformIndexHtml: (html) =>
      html
        .replace('<!-- apps -->', nav)
        .replace('<!-- adapters -->', links)
        .replace('<!-- heads -->', heads)
        .replace('<!-- pages -->', rows)
        .replace('%REACT_APP%', () => href('react')),
  };
}

export default defineConfig({
  base: './',
  publicDir,
  // The other apps build into folders of it.
  build: { outDir: '../../dist', emptyOutDir: false },
  plugins: [parla(), adapterLinks()],
  server: { port: INDEX_PORT, strictPort: true },
});
