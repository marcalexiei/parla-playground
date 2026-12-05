<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { adapters } from '@showcase/kit/adapters.ts';
import { pageHref } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { Rich } from '@showcase/ui/vue';
import { computed } from 'vue';
import type { VNodeChild } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';

const framework = adapters.vue.name;

const { t } = await useParla([shell]);
const cards = computed((): Array<[PageId, string, VNodeChild]> => {
  const { pages } = t.value.shell;
  return [
    ['plurals', pages.plurals.title(), pages.plurals.intro()],
    ['select', pages.select.title(), pages.select.intro()],
    ['formatting', pages.formatting.title(), pages.formatting.intro()],
    ['richText', pages.richText.title(), pages.richText.intro({ framework })],
    ['lazy', pages.lazy.title(), pages.lazy.intro()],
    ['fallbacks', pages.fallbacks.title(), pages.fallbacks.intro()],
    ['components', pages.components.title(), pages.components.intro()],
    ['sharedPackage', pages.sharedPackage.title(), pages.sharedPackage.intro()],
    ['typeErrors', pages.typeErrors.title(), pages.typeErrors.intro()],
  ];
});
</script>

<template>
  <article class="scenario home">
    <h1>{{ t.shell.home.title() }}</h1>
    <p class="intro">{{ t.shell.home.intro() }}</p>
    <p class="callout"><Rich :value="t.shell.home.try()" /></p>
    <h2>{{ t.shell.home.cards({ count: cards.length }) }}</h2>
    <ul class="cards">
      <li v-for="[id, title, intro] in cards" :key="id">
        <a :href="pageHref(id)">
          <span class="head" :data-page="id"><strong>{{ title }}</strong></span>
          <span class="body"><Rich :value="intro" /></span>
        </a>
      </li>
    </ul>
  </article>
</template>
