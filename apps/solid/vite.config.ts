import { appConfig } from '@playground/kit/vite.ts';
import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig(appConfig('solid', solid()));
