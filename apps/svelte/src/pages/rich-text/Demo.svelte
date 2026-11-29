<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Rich as Parts } from '@parlajs/svelte';
  import { Rich } from '@playground/ui/svelte';

  import { richText } from '../../parla/namespaces/richText.js';

  const PARLA = 'https://github.com/marcalexiei/parla';
  const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const messages = useParla([richText]);
  const t = $derived(await messages.t);

  // Svelte has no element values: a callback returns its snippet and the children to render in it.
  const toLink = (children: Parts): Parts => ({ snippet: link, children });
  const toBadge = (children: Parts): Parts => ({ snippet: badge, children });
  const toKbd = (children: Parts): Parts => ({ snippet: kbd, children });
</script>

{#snippet link(children: Parts)}<a href={PARLA}><Rich value={children} /></a>{/snippet}
{#snippet badge(children: Parts)}<span class="badge"><Rich value={children} /></span>{/snippet}
{#snippet kbd(children: Parts)}<kbd><Rich value={children} /></kbd>{/snippet}

<ul class="values">
  <!-- `strong`, `br` and `code` come from `createParla({ markup })`. -->
  <li><Rich value={t.richText.welcome({ name: 'Ada' })} /></li>
  <li><Rich value={t.richText.address()} /></li>
  <li><Rich value={t.richText.terms({ terms: toLink, privacy: toLink })} /></li>
  <li><Rich value={t.richText.nested({ link: toLink })} /></li>
  <li><Rich value={t.richText.plan({ plan: 'Pro', date: renewal, badge: toBadge })} /></li>
  <li><Rich value={t.richText.shortcut({ kbd: toKbd })} /></li>
</ul>
