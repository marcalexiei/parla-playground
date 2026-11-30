import { ParlaProvider } from '@parlajs/react';
import { startFlash } from '@showcase/kit/flash.ts';
import { withCause } from '@showcase/kit/lab.ts';
import { startLocaleSync } from '@showcase/kit/locale.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './App.js';
import { parla } from './parla.js';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';

import '@showcase/kit/styles.css';

const root = document.querySelector('#root');
if (!root) {
  throw new Error('index.html has no #root');
}

startLocaleSync(parla);
startFlash(parla);
// The shell's namespaces and the first page load before the first render, so nothing suspends.
await Promise.all([withCause('startup', async () => parla.load([shell, common])), router.start()]);
createRoot(root).render(
  <StrictMode>
    <ParlaProvider parla={parla}>
      <App />
    </ParlaProvider>
  </StrictMode>,
);
