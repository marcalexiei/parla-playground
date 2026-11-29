import type { Routes } from '@playground/kit/router.ts';
import { common } from '@playground/ui/namespaces/common.js';
import type { Component } from 'vue';

import { account } from './parla/namespaces/account.js';
import { checkout } from './parla/namespaces/checkout.js';
import { fallbacks } from './parla/namespaces/fallbacks.js';
import { formatting } from './parla/namespaces/formatting.js';
import { lazy } from './parla/namespaces/lazy.js';
import { pluralsIcu } from './parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from './parla/namespaces/pluralsMf2.js';
import { richText } from './parla/namespaces/richText.js';
import { select } from './parla/namespaces/select.js';

export const routes: Routes<{ default: Component }> = {
  home: { namespaces: [], page: async () => import('./pages/home/Page.vue') },
  plurals: {
    namespaces: [pluralsIcu, pluralsMf2],
    page: async () => import('./pages/plurals/Page.vue'),
  },
  select: { namespaces: [select], page: async () => import('./pages/select/Page.vue') },
  formatting: {
    namespaces: [formatting],
    page: async () => import('./pages/formatting/Page.vue'),
  },
  richText: { namespaces: [richText], page: async () => import('./pages/rich-text/Page.vue') },
  // `account` is left out on purpose: the page's panel waits for it.
  lazy: { namespaces: [lazy], page: async () => import('./pages/lazy/Page.vue') },
  fallbacks: { namespaces: [fallbacks], page: async () => import('./pages/fallbacks/Page.vue') },
  typedProps: {
    namespaces: [checkout, account],
    page: async () => import('./pages/typed-props/Page.vue'),
  },
  sharedPackage: {
    namespaces: [common],
    page: async () => import('./pages/shared-package/Page.vue'),
  },
  typeErrors: { namespaces: [], page: async () => import('./pages/type-errors/Page.vue') },
};
