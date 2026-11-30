import { useLocale, useParla } from '@parlajs/react';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { ReactNode } from 'react';

import { typesSource } from '../../code/sources.js';
import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.js';

import { ComponentsDemo } from './Demo.js';

export function Page(): ReactNode {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t.shell.pages.components.title()}
      intro={t.shell.pages.components.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        typesSource('checkout'),
        ...catalogSources('checkout', locale),
        ...catalogSources('account', locale),
      ]}>
      <ComponentsDemo />
    </Scenario>
  );
}
