import { useLocale, useParla } from '@parlajs/react';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { ReactNode } from 'react';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.js';

import { FormattingDemo } from './Demo.js';

export function Page(): ReactNode {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t.shell.pages.formatting.title()}
      intro={t.shell.pages.formatting.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        fileSource('parla.tsx', async () => import('../../parla.tsx?raw')),
        fileSource('relative.ts', async () => import('@playground/kit/relative.ts?raw')),
        ...catalogSources('formatting', locale),
      ]}>
      <FormattingDemo />
    </Scenario>
  );
}
