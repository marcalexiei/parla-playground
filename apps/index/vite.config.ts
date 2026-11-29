import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

// Each app's dev server has its own port, set in its Vite config.
const PORTS = { react: 5174, solid: 5175, svelte: 5176, vue: 5177 };

function devLinks(): Plugin {
  return {
    name: 'playground:dev-links',
    apply: 'serve',
    transformIndexHtml: (html) =>
      html.replaceAll(
        /href="\.\/(?<app>react|solid|svelte|vue)\/"/g,
        (_, app: keyof typeof PORTS) => `href="http://localhost:${PORTS[app]}/"`,
      ),
  };
}

export default defineConfig({
  base: './',
  // The other apps build into folders of it.
  build: { outDir: '../../dist', emptyOutDir: false },
  plugins: [devLinks()],
  server: { port: 5173, strictPort: true },
});
