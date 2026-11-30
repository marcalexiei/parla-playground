<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { typesSource } from '../../code/sources.ts';
import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  fileSource('Cart.vue', async () => import('./Cart.vue?raw')),
  fileSource('Profile.vue', async () => import('./Profile.vue?raw')),
  typesSource('checkout'),
  ...catalogSources('checkout', locale.value),
  ...catalogSources('account', locale.value),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.components.title()"
    :intro="t.shell.pages.components.intro()"
    :sources>
    <Demo />
  </Scenario>
</template>
