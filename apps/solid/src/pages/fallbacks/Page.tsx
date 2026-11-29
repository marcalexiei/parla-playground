import { useLocale, useParla } from '@parlajs/solid';
import { FALLBACKS_BUILD } from '@playground/kit/catalogs.ts';
import { catalogSources, fileSource, textSource } from '@playground/kit/sources.ts';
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
        textSource('parla build', FALLBACKS_BUILD),
      ]}>
      <FallbacksDemo />
    </Scenario>
  );
}
