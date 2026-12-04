import { useLocale, useParla } from '@parlajs/react';
import { FALLBACKS_BUILD } from '@showcase/kit/catalogs.ts';
import { catalogSources, fileSource } from '@showcase/kit/sources.ts';
import type { ReactNode } from 'react';

import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.js';

import { FallbacksDemo } from './Demo.js';

export function Page(): ReactNode {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t.shell.pages.fallbacks.title()}
      intro={t.shell.pages.fallbacks.intro()}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        ...catalogSources('fallbacks', locale === 'en' ? 'de' : locale),
      ]}>
      <FallbacksDemo />
      <pre className="terminal" dir="ltr" translate="no">
        <span className="prompt">$ parla build</span>
        {'\n'}
        {FALLBACKS_BUILD}
      </pre>
    </Scenario>
  );
}
