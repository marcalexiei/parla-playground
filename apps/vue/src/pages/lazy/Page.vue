<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  fileSource('Account.vue', async () => import('./Account.vue?raw')),
  fileSource('routes.ts', async () => import('../../routes.ts?raw')),
  fileSource('router.ts', async () => import('@playground/kit/router.ts?raw')),
  ...catalogSources('lazy', locale.value),
  ...catalogSources('account', locale.value),
]);
</script>

<template>
  <Scenario :title="t.shell.pages.lazy.title()" :intro="t.shell.pages.lazy.intro()" :sources>
    <Demo />
  </Scenario>
</template>
