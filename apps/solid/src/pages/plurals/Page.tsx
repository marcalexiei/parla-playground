import { useLocale, useParla } from '@parlajs/solid';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { PluralsDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.plurals.title()}
      intro={t().shell.pages.plurals.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        ...catalogSources('plurals-icu', locale()),
        ...catalogSources('plurals-mf2', locale()),
      ]}>
      <PluralsDemo />
    </Scenario>
  );
}
