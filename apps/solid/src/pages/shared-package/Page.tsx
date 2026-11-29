import { useLocale, useParla } from '@parlajs/solid';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { SharedPackageDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.sharedPackage.title()}
      intro={t().shell.pages.sharedPackage.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        fileSource(
          'packages/ui/src/solid/index.tsx',
          async () => import('../../../../../packages/ui/src/solid/index.tsx?raw'),
        ),
        fileSource(
          'packages/ui/parla.config.ts',
          async () => import('../../../../../packages/ui/parla.config.ts?raw'),
        ),
        ...catalogSources('common', locale(), 'ui'),
      ]}>
      <SharedPackageDemo />
    </Scenario>
  );
}
