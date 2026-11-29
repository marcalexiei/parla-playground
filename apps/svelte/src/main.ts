import { mount } from 'svelte';

import Root from './Root.svelte';

import '../../../frameworks/styles.css';

const target = document.querySelector('#root');
if (!target) {
  throw new Error('index.html has no #root');
}
mount(Root, { target });
