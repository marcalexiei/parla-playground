import { useParla } from '@parlajs/solid';
import type { Element } from 'solid-js';

import { richText } from '../../parla/namespaces/richText.js';

const PARLA = 'https://github.com/marcalexiei/parla';
const renewal = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

const link = (children: Element): Element => <a href={PARLA}>{children}</a>;
const badge = (children: Element): Element => <span class="badge">{children}</span>;
const kbd = (children: Element): Element => <kbd>{children}</kbd>;

export function RichTextDemo(): Element {
  const { t } = useParla([richText]);
  return (
    <ul class="values">
      {/* `strong`, `br` and `code` come from `createParla({ markup })`. */}
      <li>{t().richText.welcome({ name: 'Ada' })}</li>
      <li>{t().richText.address()}</li>
      <li>{t().richText.terms({ terms: link, privacy: link })}</li>
      <li>{t().richText.nested({ link })}</li>
      <li>{t().richText.plan({ plan: 'Pro', date: renewal, badge })}</li>
      <li>{t().richText.shortcut({ kbd })}</li>
    </ul>
  );
}
