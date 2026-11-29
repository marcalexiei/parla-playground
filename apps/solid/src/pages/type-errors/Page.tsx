import { useParla } from '@parlajs/solid';
import { fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  return (
    <Scenario
      title={t().shell.pages.typeErrors.title()}
      intro={t().shell.pages.typeErrors.intro()}
      sources={[
        fileSource('examples.tsx', async () => import('./examples.tsx?raw')),
        fileSource('checkout.d.ts', async () => import('../../parla/namespaces/checkout.d.ts?raw')),
      ]}
    />
  );
}
