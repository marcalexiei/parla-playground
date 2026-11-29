<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { DELAYS, lab, updateLab } from '@playground/kit/lab.ts';
import { localeName, milliseconds } from '@playground/kit/locale.ts';
import { computed, ref } from 'vue';

import { fromStore } from '../fromStore.ts';
import { shell } from '../parla/namespaces/shell.js';

import ChunkLog from './ChunkLog.vue';

const { locale } = useLocale();
const state = fromStore(lab);
const open = ref(false);
const loading = computed(() => state.value.chunks.some((chunk) => chunk.ms === undefined));
const delay = computed({
  get: () => state.value.delay,
  set: (ms) => {
    updateLab({ delay: ms });
  },
});
const highlight = computed({
  get: () => state.value.highlight,
  set: (checked) => {
    updateLab({ highlight: checked });
  },
});
const { t } = await useParla([shell]);
</script>

<template>
  <!-- The locale switch, made visible: its status, a chunk delay, and the chunk log. -->
  <div class="lab-bar" :data-switching="state.switching ? '' : undefined">
    <p class="lab-status" role="status">
      <span :class="state.switching ? 'spinner' : 'dot'" aria-hidden="true"></span>
      {{
        state.switching
          ? t.shell.lab.switching({
              locale: localeName(state.switching, locale),
              current: localeName(locale, locale),
            })
          : t.shell.lab.showing({ locale: localeName(locale, locale) })
      }}
    </p>
    <div class="lab-controls">
      <label>
        {{ t.shell.lab.delay() }}
        <select v-model="delay">
          <option v-for="ms in DELAYS" :key="ms" :value="ms">
            {{ ms === 0 ? t.shell.lab.off() : milliseconds(locale, ms) }}
          </option>
        </select>
      </label>
      <label class="check">
        <input v-model="highlight" type="checkbox" />
        {{ t.shell.lab.highlight() }}
      </label>
      <button type="button" :aria-expanded="open" @click="open = !open">
        <span v-if="loading" class="spinner" aria-hidden="true"></span>
        {{ t.shell.lab.chunks({ count: state.chunks.length }) }}
      </button>
    </div>
    <ChunkLog v-if="open" @close="open = false" />
  </div>
</template>
