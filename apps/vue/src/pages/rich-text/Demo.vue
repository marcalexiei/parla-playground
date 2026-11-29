<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { Rich } from '@playground/ui/vue';
import { h } from 'vue';
import type { VNodeChild } from 'vue';

import { richText } from '../../parla/namespaces/richText.js';

const PARLA = 'https://github.com/marcalexiei/parla';
const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

const link = (children: VNodeChild): VNodeChild => h('a', { href: PARLA }, [children]);
const badge = (children: VNodeChild): VNodeChild => h('span', { class: 'badge' }, [children]);
const kbd = (children: VNodeChild): VNodeChild => h('kbd', [children]);

const { t } = await useParla([richText]);
</script>

<template>
  <ul class="values">
    <!-- `strong`, `br` and `code` come from `createParla({ markup })`. -->
    <li><Rich :value="t.richText.welcome({ name: 'Ada' })" /></li>
    <li><Rich :value="t.richText.address()" /></li>
    <li><Rich :value="t.richText.terms({ terms: link, privacy: link })" /></li>
    <li><Rich :value="t.richText.nested({ link })" /></li>
    <li><Rich :value="t.richText.plan({ plan: 'Pro', date: renewal, badge })" /></li>
    <li><Rich :value="t.richText.shortcut({ kbd })" /></li>
  </ul>
</template>
