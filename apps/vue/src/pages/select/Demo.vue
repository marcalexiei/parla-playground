<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import type { Translations } from '@parlajs/vue';
import { computed, ref } from 'vue';

import { select } from '../../parla/namespaces/select.js';

import Choice from './Choice.vue';

const METHODS = ['card', 'transfer', 'cash', 'voucher'] as const;
const ROLES = ['admin', 'member', 'other'] as const;

type Method = (typeof METHODS)[number];

/** Each key takes only its own params; any other string needs them all. */
function payment(t: Translations<typeof select>, method: Method): [call: string, text: string] {
  if (method === 'card') {
    return ["{ method: 'card', last4: '4242' }", t.select.payment({ method, last4: '4242' })];
  }
  if (method === 'transfer') {
    return [
      "{ method: 'transfer', reference: 'INV-2048' }",
      t.select.payment({ method, reference: 'INV-2048' }),
    ];
  }
  if (method === 'cash') {
    return ["{ method: 'cash' }", t.select.payment({ method })];
  }
  // An unlisted literal is a type error; as a `string`, `voucher` reaches `*`.
  return [
    "{ method: 'voucher' as string, last4: '', reference: '' }",
    t.select.payment({ method: method as string, last4: '', reference: '' }),
  ];
}

const method = ref<Method>('card');
const role = ref<(typeof ROLES)[number]>('member');
const { t } = await useParla([select]);
const paid = computed(() => payment(t.value, method.value));
</script>

<template>
  <Choice v-model="method" name="method" :options="METHODS" />
  <pre class="call" dir="ltr">t.select.payment({{ paid[0] }})</pre>
  <p class="output">{{ paid[1] }}</p>
  <Choice v-model="role" name="role" :options="ROLES" />
  <p class="output">{{ t.select.role({ role }) }}</p>
</template>
