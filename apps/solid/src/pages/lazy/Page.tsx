import { useLocale, useParla } from '@parlajs/solid';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { LazyDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.lazy.title()}
      intro={t().shell.pages.lazy.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        fileSource('routes.ts', async () => import('../../routes.ts?raw')),
        fileSource('router.ts', async () => import('@playground/kit/router.ts?raw')),
        ...catalogSources('lazy', locale()),
        ...catalogSources('account', locale()),
      ]}>
      <LazyDemo />
    </Scenario>
  );
}
