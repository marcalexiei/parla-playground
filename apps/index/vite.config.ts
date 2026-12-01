import { icons } from '@iconify-json/lucide';
import { parla } from '@parlajs/compiler/vite';
import { adapters, INDEX_PORT } from '@showcase/kit/adapters.ts';
import type { AdapterId } from '@showcase/kit/adapters.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import { publicDir } from '@showcase/kit/vite.ts';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

import shell from '../../packages/kit/locales/en/shell.json' with { type: 'json' };

import { cards } from './src/cards.ts';

const icon = (name: string): string =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${icons.icons[name].body}</svg>`;

const ids = Object.keys(adapters) as Array<AdapterId>;

/** Fills the page with the adapters and their pages: folders beside it once built, each on its own server in dev. */
function adapterLinks(): Plugin {
  let dev = false;
  const href = (id: AdapterId): string =>
    dev ? `http://localhost:${adapters[id].port}/` : `./${id}/`;
  const radios = (): string =>
    ids
      .map(
        (id) =>
          `<label data-framework="${id}"><input type="radio" name="framework" value="${href(id)}"${id === 'react' ? ' checked' : ''} />${adapters[id].name}</label>`,
      )
      .join('');
  const links = (): string =>
    pageIds
      .map(
        (page) =>
          `<li><a href="${href('react')}${pageHref(page)}">${icon(cards[page].icon)}<b>${shell.nav[page]}</b><span>${cards[page].text}</span></a></li>`,
      )
      .join('');
  return {
    name: 'showcase:adapter-links',
    configResolved({ command }): void {
      dev = command === 'serve';
    },
    transformIndexHtml: (html) =>
      html
        .replace('<!-- adapters -->', radios)
        .replace('<!-- pages -->', links)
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
