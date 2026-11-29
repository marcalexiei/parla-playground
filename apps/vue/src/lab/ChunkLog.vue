<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { clearChunks, lab } from '@playground/kit/lab.ts';
import { milliseconds } from '@playground/kit/locale.ts';

import { fromStore } from '../fromStore.ts';
import { shell } from '../parla/namespaces/shell.js';

/** Every chunk fetched this visit, newest first, with what asked for it. */
const emit = defineEmits<{ close: [] }>();

const { locale } = useLocale();
const state = fromStore(lab);
const { t } = await useParla([shell]);
</script>

<template>
  <section class="chunk-log" :aria-label="t.shell.lab.log()" data-no-flash>
    <header>
      <h2>{{ t.shell.lab.log() }}</h2>
      <button type="button" @click="clearChunks">{{ t.shell.lab.clear() }}</button>
      <button type="button" @click="emit('close')">{{ t.shell.lab.close() }}</button>
    </header>
    <p v-if="state.chunks.length === 0" class="muted">{{ t.shell.lab.empty() }}</p>
    <ol v-else dir="ltr">
      <li
        v-for="chunk in state.chunks.toReversed()"
        :key="chunk.id"
        :class="{ failed: chunk.failed }">
        <code>{{ chunk.locale }}/{{ chunk.namespace }}.js</code>
        <span class="cause">{{ chunk.cause }}</span>
        <span class="ms">
          {{ chunk.ms === undefined ? t.shell.lab.pending() : milliseconds(locale, chunk.ms) }}
        </span>
      </li>
    </ol>
    <p class="muted">{{ t.shell.lab.fallbacks({ count: state.fallbacksWhileSwitching }) }}</p>
  </section>
</template>
