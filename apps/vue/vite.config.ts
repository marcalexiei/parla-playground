import { parla } from '@parlajs/compiler/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { outDir: '../../dist/vue', emptyOutDir: true },
  plugins: [parla(), vue()],
  server: { port: 5177, strictPort: true },
});
