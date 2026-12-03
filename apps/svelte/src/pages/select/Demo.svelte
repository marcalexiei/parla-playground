<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Translations } from '@parlajs/svelte';

  import { select } from '../../parla/namespaces/select.js';

  import Choice from './Choice.svelte';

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

  const messages = useParla([select]);
  const t = $derived(await messages.t);
  let method = $state<Method>('card');
  let role = $state<(typeof ROLES)[number]>('member');
  const [call, text] = $derived(payment(t, method));
</script>

<Choice name="method" options={METHODS} bind:value={method} />
<pre class="call" dir="ltr">t.select.payment({call})</pre>
<p class="output">{text}</p>
<Choice name="role" options={ROLES} bind:value={role} />
<p class="output">{t.select.role({ role })}</p>
