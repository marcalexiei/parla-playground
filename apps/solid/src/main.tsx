import { ParlaProvider } from '@parlajs/solid';
import { render } from '@solidjs/web';

import { App } from './App.jsx';
import { parla } from './parla.jsx';
import { shop } from './parla/namespaces/shop.js';

import '../../../frameworks/styles.css';

const root = document.querySelector('#root');
if (!root) {
  throw new Error('index.html has no #root');
}

// Before the first render, so it never waits.
await parla.load([shop]);
render(
  () => (
    <ParlaProvider parla={parla}>
      <App />
    </ParlaProvider>
  ),
  root,
);
