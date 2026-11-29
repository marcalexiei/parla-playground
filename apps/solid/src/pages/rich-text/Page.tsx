import { useLocale, useParla } from '@parlajs/solid';
import { adapters } from '@playground/kit/adapters.ts';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import type { Element } from 'solid-js';

import { typesSource } from '../../code/sources.js';
import { shell } from '../../parla/namespaces/shell.js';
import { Scenario } from '../../Scenario.jsx';

import { RichTextDemo } from './Demo.jsx';

export function Page(): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  return (
    <Scenario
      title={t().shell.pages.richText.title()}
      intro={t().shell.pages.richText.intro({ framework: adapters.solid.name })}
      sources={[
        fileSource('Demo.tsx', async () => import('./Demo.tsx?raw')),
        fileSource('parla.tsx', async () => import('../../parla.tsx?raw')),
        typesSource('richText'),
        ...catalogSources('rich-text', locale()),
      ]}>
      <RichTextDemo />
    </Scenario>
  );
}
