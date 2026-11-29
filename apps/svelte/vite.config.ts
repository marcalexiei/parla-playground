import { parla } from '@parlajs/compiler/vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { outDir: '../../dist/svelte', emptyOutDir: true },
  plugins: [parla(), svelte()],
  server: { port: 5176, strictPort: true },
});
