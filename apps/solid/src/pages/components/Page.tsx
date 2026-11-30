import { useLocale, useParla } from '@parlajs/solid';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { typesSource } from '../../code/sources.js';
import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { ComponentsDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.components.title()}
      intro={t().shell.pages.components.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        typesSource('checkout'),
        ...catalogSources('checkout', locale()),
        ...catalogSources('account', locale()),
      ]}>
      <ComponentsDemo />
    </Scenario>
  );
}
