<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { h } from 'vue';
import type { VNodeChild } from 'vue';

import { PARLA_URL, YEAR } from '../footer.ts';
import { common } from '../parla/namespaces/common.js';

import { Rich } from './Rich.ts';

const { t } = await useParla([common]);
const link = (children: VNodeChild): VNodeChild => h('a', { href: PARLA_URL }, [children]);
</script>

<template>
  <footer class="footer">
    <Rich :value="t.common.footer({ year: YEAR, link })" />
    <small>{{ t.common.translations() }}</small>
  </footer>
</template>
