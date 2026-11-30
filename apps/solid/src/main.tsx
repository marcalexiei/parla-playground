import { ParlaProvider } from '@parlajs/solid';
import { startFlash } from '@showcase/kit/flash.ts';
import { withCause } from '@showcase/kit/lab.ts';
import { startLocaleSync } from '@showcase/kit/locale.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { render } from '@solidjs/web';

import { App } from './App.jsx';
import { parla } from './parla.jsx';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';

import '@showcase/kit/styles.css';

const root = document.querySelector('#root');
if (!root) {
  throw new Error('index.html has no #root');
}

startLocaleSync(parla);
startFlash(parla);
// The shell's namespaces and the first page load before the first render, so nothing waits.
await Promise.all([withCause('startup', async () => parla.load([shell, common])), router.start()]);
render(
  () => (
    <ParlaProvider parla={parla}>
      <App />
    </ParlaProvider>
  ),
  root,
);
