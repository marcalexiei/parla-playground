<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { lab } from '@showcase/kit/lab.ts';
import { adapterHref, docsHref, indexHref } from '@showcase/kit/links.ts';
import { switchLocale } from '@showcase/kit/locale.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@showcase/ui/vue';
import { computed, watchEffect } from 'vue';

import { fromStore } from './fromStore.ts';
import LabBar from './lab/LabBar.vue';
import { parla } from './parla.ts';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.ts';

const { name } = adapters.vue;
const logo = `${import.meta.env.BASE_URL}logo-dark.svg`;

const state = fromStore(lab);
const route = fromStore(router);
const { t } = await useParla([shell, common]);
const labels = computed<Record<PageId, string>>(() => ({
  home: t.value.shell.nav.home(),
  plurals: t.value.shell.nav.plurals(),
  select: t.value.shell.nav.select(),
  formatting: t.value.shell.nav.formatting(),
  richText: t.value.shell.nav.richText(),
  lazy: t.value.shell.nav.lazy(),
  fallbacks: t.value.shell.nav.fallbacks(),
  components: t.value.shell.nav.components(),
  sharedPackage: t.value.shell.nav.sharedPackage(),
  typeErrors: t.value.shell.nav.typeErrors(),
}));

watchEffect(() => {
  const { id } = route.value;
  const title = `${t.value.common.app.title()} · ${name}`;
  document.title = id === 'home' ? title : `${labels.value[id]} · ${title}`;
});
</script>

<template>
  <div class="app">
    <header class="site-bar">
      <a class="logo" :href="docsHref">
        <img :src="logo" alt="Parla" width="101" height="40" />
      </a>
      <nav class="site-nav" aria-label="Parla">
        <a :href="docsHref">Docs</a>
        <a :href="indexHref" aria-current="true">Showcase</a>
      </nav>
    </header>
    <LabBar>
      <div class="picker adapters">
        <button
          type="button"
          popovertarget="adapters"
          :aria-label="`${name}, ${t.shell.adapters()}`">
          {{ name }}
        </button>
        <ul id="adapters" popover="auto">
          <li v-for="adapter in adapterIds" :key="adapter">
            <a
              :href="adapterHref(adapter, route.id)"
              :data-framework="adapter"
              :aria-current="adapter === 'vue' ? 'page' : undefined">
              {{ adapters[adapter].name }}
            </a>
          </li>
          <li>
            <a :href="indexHref">{{ t.shell.index() }}</a>
          </li>
        </ul>
      </div>
      <LocaleSwitcher
        :pending="state.switching"
        @select="(locale) => void switchLocale(parla, locale)" />
    </LabBar>
    <div class="layout">
      <nav class="nav" :aria-label="t.shell.nav.label()">
        <ul>
          <li v-for="id in pageIds" :key="id">
            <a
              :href="pageHref(id)"
              :data-page="id"
              :aria-current="id === route.id ? 'page' : undefined"
              :aria-busy="id === route.pending">
              {{ labels[id] }}
              <span
                v-if="id === route.pending"
                class="spinner"
                role="status"
                :aria-label="t.common.loading()"></span>
            </a>
          </li>
        </ul>
      </nav>
      <main class="main" :aria-busy="route.pending !== null">
        <!-- Keeps the current page until the next one's `setup` settles. -->
        <Suspense><component :is="route.page.default" :key="route.id" /></Suspense>
      </main>
    </div>
    <Footer />
  </div>
</template>
