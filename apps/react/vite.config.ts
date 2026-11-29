import { appConfig } from '@playground/kit/vite.ts';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(appConfig('react', react()));
