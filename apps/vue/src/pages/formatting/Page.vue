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
  fileSource('parla.ts', async () => import('../../parla.ts?raw')),
  fileSource('relative.ts', async () => import('@playground/kit/relative.ts?raw')),
  ...catalogSources('formatting', locale.value),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.formatting.title()"
    :intro="t.shell.pages.formatting.intro()"
    :sources>
    <Demo />
  </Scenario>
</template>
