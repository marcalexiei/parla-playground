import { appConfig } from '@showcase/kit/vite.ts';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig(appConfig('svelte', svelte()));
