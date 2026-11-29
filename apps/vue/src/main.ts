import { startFlash } from '@playground/kit/flash.ts';
import { withCause } from '@playground/kit/lab.ts';
import { startLocaleSync } from '@playground/kit/locale.ts';
import { common } from '@playground/ui/namespaces/common.js';
import { createApp } from 'vue';

import { parla } from './parla.ts';
import { shell } from './parla/namespaces/shell.js';
import Root from './Root.vue';
import { router } from './router.ts';

import '@playground/kit/styles.css';

const root = document.querySelector('#root');
if (!root) {
  throw new Error('index.html has no #root');
}

startLocaleSync(parla);
startFlash(parla);
// The shell's namespaces and the first page load before the first render, so nothing waits.
await Promise.all([withCause('startup', async () => parla.load([shell, common])), router.start()]);
createApp(Root).mount(root);
