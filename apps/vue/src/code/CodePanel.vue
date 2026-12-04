<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { adapters } from '@showcase/kit/adapters.ts';
import { isParlaFile } from '@showcase/kit/highlight.ts';
import type { Source } from '@showcase/kit/sources.ts';
import { computed, ref, watch } from 'vue';

import { shell } from '../parla/namespaces/shell.js';

import Code from './Code.vue';

/** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
const props = defineProps<{ sources: ReadonlyArray<Source> }>();

const tab = ref(0);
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
</script>

<template>
  <p class="code-note" role="note">{{ t.shell.code.parla({ framework: adapters.vue.name }) }}</p>
  <section class="code-panel" :aria-label="t.shell.code.label()" data-no-flash>
    <div class="tabs" role="tablist" dir="ltr">
      <button
        v-for="(source, index) in sources"
        :key="source.label"
        type="button"
        role="tab"
        :aria-selected="source === active"
        :class="['tab', { 'parla-file': isParlaFile(source.label) }]"
        @click="tab = index">
        {{ source.label }}
      </button>
    </div>
    <pre v-if="shown === null" class="code"></pre>
    <Code v-else :label="shown.label" :source="shown.text" />
  </section>
</template>
