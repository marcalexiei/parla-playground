import { useLocale, useParla } from '@parlajs/react';
import { FALLBACKS_BUILD } from '@playground/kit/catalogs.ts';
import { catalogSources, fileSource, textSource } from '@playground/kit/sources.ts';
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
        textSource('parla build', FALLBACKS_BUILD),
      ]}>
      <FallbacksDemo />
    </Scenario>
  );
}
