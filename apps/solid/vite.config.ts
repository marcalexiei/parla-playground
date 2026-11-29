import { parla } from '@parlajs/compiler/vite';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { outDir: '../../dist/solid', emptyOutDir: true },
  plugins: [parla(), solid()],
  server: { port: 5175, strictPort: true },
});
