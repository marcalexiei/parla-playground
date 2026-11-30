import { appConfig } from '@showcase/kit/vite.ts';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig(appConfig('vue', vue()));
