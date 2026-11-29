<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { Rich } from '@playground/ui/vue';
import { ref } from 'vue';

import Loading from '../../lab/Loading.vue';
import { lazy } from '../../parla/namespaces/lazy.js';

import Account from './Account.vue';

const open = ref(false);
// `lazy` was loaded by the route loader in `routes.ts`, so this never waits for a chunk.
const { t } = await useParla([lazy]);
</script>

<template>
  <p><Rich :value="t.lazy.loaded()" /></p>
  <button type="button" :aria-expanded="open" @click="open = !open">
    {{ open ? t.lazy.hide() : t.lazy.show() }}
  </button>
  <Suspense v-if="open">
    <Account />
    <template #fallback>
      <Loading>{{ t.lazy.suspending() }}</Loading>
    </template>
  </Suspense>
  <p class="muted">{{ t.lazy.cached() }}</p>
</template>
