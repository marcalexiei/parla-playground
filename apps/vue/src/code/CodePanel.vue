<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { adapters } from '@showcase/kit/adapters.ts';
import { fileClass } from '@showcase/kit/highlight.ts';
import { legendOpen, saveLegendOpen } from '@showcase/kit/legend.ts';
import type { Source } from '@showcase/kit/sources.ts';
import { computed, ref, watch } from 'vue';

import { shell } from '../parla/namespaces/shell.js';

import Code from './Code.vue';

/** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
const props = defineProps<{ sources: ReadonlyArray<Source> }>();

const tab = ref(0);
const legend = legendOpen();
const shown = ref<{ label: string; text: string } | null>(null);
const active = computed(() => props.sources[Math.min(tab.value, props.sources.length - 1)]);

// The label: a locale switch passes new source objects for the same files.
watch(
  () => active.value?.label,
  async (label, _, onCleanup) => {
    let live = true;
    onCleanup(() => {
      live = false;
    });
    const text = await active.value?.load();
    if (live) {
      shown.value = label !== undefined && text !== undefined ? { label, text } : null;
    }
  },
  { immediate: true },
);

const { t } = await useParla([shell]);

function toggle(event: Event): void {
  if (event.currentTarget instanceof HTMLDetailsElement) {
    saveLegendOpen(event.currentTarget.open);
  }
}
</script>

<template>
  <details class="code-legend" :open="legend" @toggle="toggle">
    <summary>{{ t.shell.code.legend.title() }}</summary>
    <ul>
      <li><span class="legend-key line"></span>{{ t.shell.code.legend.lines() }}</li>
      <li>
        <span class="legend-key framework-file"></span
        >{{ t.shell.code.legend.framework({ framework: adapters.vue.name }) }}
      </li>
      <li><span class="legend-key ts-file"></span>{{ t.shell.code.legend.typescript() }}</li>
      <li><span class="legend-key parla-file"></span>{{ t.shell.code.legend.parla() }}</li>
    </ul>
  </details>
  <section class="code-panel" :aria-label="t.shell.code.label()" data-no-flash>
    <div class="tabs" role="tablist" dir="ltr">
      <button
        v-for="(source, index) in sources"
        :key="source.label"
        type="button"
        role="tab"
        :aria-selected="source === active"
        :class="['tab', fileClass(source.label)]"
        @click="tab = index">
        {{ source.label }}
      </button>
    </div>
    <pre v-if="shown === null" class="code"></pre>
    <Code v-else :label="shown.label" :source="shown.text" />
  </section>
</template>
