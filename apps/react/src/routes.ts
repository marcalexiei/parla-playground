import type { Routes } from '@playground/kit/router.ts';
import { common } from '@playground/ui/namespaces/common.js';
import type { ComponentType } from 'react';

import { account } from './parla/namespaces/account.js';
import { checkout } from './parla/namespaces/checkout.js';
import { fallbacks } from './parla/namespaces/fallbacks.js';
import { formatting } from './parla/namespaces/formatting.js';
import { lazy } from './parla/namespaces/lazy.js';
import { pluralsIcu } from './parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from './parla/namespaces/pluralsMf2.js';
import { richText } from './parla/namespaces/richText.js';
import { select } from './parla/namespaces/select.js';

export const routes: Routes<{ Page: ComponentType }> = {
  home: { namespaces: [], page: async () => import('./pages/home/Page.js') },
  plurals: {
    namespaces: [pluralsIcu, pluralsMf2],
    page: async () => import('./pages/plurals/Page.js'),
  },
  select: { namespaces: [select], page: async () => import('./pages/select/Page.js') },
  formatting: { namespaces: [formatting], page: async () => import('./pages/formatting/Page.js') },
  richText: { namespaces: [richText], page: async () => import('./pages/rich-text/Page.js') },
  // `account` is left out on purpose: the page's panel suspends on it.
  lazy: { namespaces: [lazy], page: async () => import('./pages/lazy/Page.js') },
  fallbacks: { namespaces: [fallbacks], page: async () => import('./pages/fallbacks/Page.js') },
  typedProps: {
    namespaces: [checkout, account],
    page: async () => import('./pages/typed-props/Page.js'),
  },
  sharedPackage: {
    namespaces: [common],
    page: async () => import('./pages/shared-package/Page.js'),
  },
  typeErrors: { namespaces: [], page: async () => import('./pages/type-errors/Page.js') },
};
