<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { FALLBACKS_BUILD } from '@playground/kit/catalogs.ts';
import { catalogSources, fileSource, textSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  ...catalogSources('fallbacks', locale.value === 'en' ? 'de' : locale.value),
  textSource('parla build', FALLBACKS_BUILD),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.fallbacks.title()"
    :intro="t.shell.pages.fallbacks.intro()"
    :sources>
    <Demo />
  </Scenario>
</template>
