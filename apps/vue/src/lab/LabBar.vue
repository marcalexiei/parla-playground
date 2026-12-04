<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { DELAYS, lab, updateLab } from '@showcase/kit/lab.ts';
import { localeName, seconds } from '@showcase/kit/locale.ts';
import { computed, ref } from 'vue';

import { fromStore } from '../fromStore.ts';
import { shell } from '../parla/namespaces/shell.js';

import ChunkLog from './ChunkLog.vue';

const { locale } = useLocale();
const state = fromStore(lab);
const open = ref(false);
const loading = computed(() => state.value.chunks.some((chunk) => chunk.ms === undefined));
const highlight = computed({
  get: () => state.value.highlight,
  set: (checked) => {
    updateLab({ highlight: checked });
  },
});
const { t } = await useParla([shell]);
const waiting = computed(() =>
  t.value.shell.lab.waiting({ current: localeName(locale.value, locale.value) }),
);
</script>

<template>
  <!-- The locale switch, made visible: the pickers, its status, a chunk delay, and the chunk log. -->
  <div class="lab-bar" :data-switching="state.switching ? '' : undefined">
    <div class="lab-pickers"><slot /></div>
    <p class="lab-status" role="status">
      <span
        v-if="state.switching"
        class="tip"
        tabindex="0"
        role="img"
        :aria-label="waiting"
        :data-tip="waiting">
        <span class="spinner"></span>
      </span>
      <span v-else class="dot" aria-hidden="true"></span>
      {{
        state.switching
          ? t.shell.lab.switching({ locale: localeName(state.switching, locale) })
          : t.shell.lab.showing({ locale: localeName(locale, locale) })
      }}
    </p>
    <div class="lab-controls">
      <div class="picker delay">
        {{ t.shell.lab.delay() }}
        <button
          type="button"
          popovertarget="delays"
          :aria-label="`${seconds(locale, state.delay)}, ${t.shell.lab.delay()}`">
          {{ seconds(locale, state.delay) }}
        </button>
        <ul id="delays" popover="auto">
          <li v-for="value in DELAYS" :key="value">
            <button
              type="button"
              popovertarget="delays"
              popovertargetaction="hide"
              :aria-current="value === state.delay ? 'true' : undefined"
              @click="updateLab({ delay: value })">
              {{ seconds(locale, value) }}
            </button>
          </li>
        </ul>
      </div>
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
