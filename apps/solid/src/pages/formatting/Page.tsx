import { useLocale, useParla } from '@parlajs/solid';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { FormattingDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.formatting.title()}
      intro={t().shell.pages.formatting.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        fileSource('parla.tsx', async () => import('../../parla.tsx?raw')),
        fileSource('relative.ts', async () => import('@playground/kit/relative.ts?raw')),
        ...catalogSources('formatting', locale()),
      ]}>
      <FormattingDemo />
    </Scenario>
  );
}
