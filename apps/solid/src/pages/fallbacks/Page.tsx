import { useLocale, useParla } from '@parlajs/solid';
import { FALLBACKS_BUILD } from '@showcase/kit/catalogs.ts';
import { catalogSources, fileSource } from '@showcase/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { FallbacksDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.fallbacks.title()}
      intro={t().shell.pages.fallbacks.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        ...catalogSources('fallbacks', locale() === 'en' ? 'de' : locale()),
      ]}>
      <FallbacksDemo />
      <pre class="terminal" dir="ltr" translate="no">
        <span class="prompt">$ parla build</span>
        {'\n'}
        {FALLBACKS_BUILD}
      </pre>
    </Scenario>
  );
}
