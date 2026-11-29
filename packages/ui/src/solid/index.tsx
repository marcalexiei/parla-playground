import { useLocale, useParla } from '@parlajs/solid';
import type { Locale } from '@parlajs/solid';
import { For } from 'solid-js';
import type { Element } from 'solid-js';

import { PARLA_URL, YEAR } from '../footer.ts';
import { ownName } from '../ownName.ts';
import { common } from '../parla/namespaces/common.js';

export function LocaleSwitcher(props: {
  /** The locale being loaded, if any. */
  readonly pending?: Locale | null;
  readonly onSelect: (locale: Locale) => void;
}): Element {
  const { t } = useParla([common]);
  const { locale, locales } = useLocale();
  return (
    <div class="locale-switcher" role="group" aria-label={t().common.locale.label()}>
      <For each={locales()}>
        {(option) => (
          <button
            type="button"
            lang={option}
            aria-pressed={option === locale() ? 'true' : 'false'}
            aria-busy={option === props.pending ? 'true' : 'false'}
            class={{ pending: option === props.pending }}
            onClick={() => {
              props.onSelect(option);
            }}>
            {ownName(option)}
          </button>
        )}
      </For>
    </div>
  );
}

export function Pagination(props: {
  readonly page: number;
  readonly total: number;
  readonly onChange: (page: number) => void;
}): Element {
  const { t } = useParla([common]);
  const status = (): string => t().common.pager.status({ page: props.page, total: props.total });
  return (
    <nav class="pagination" aria-label={status()}>
      <button
        type="button"
        disabled={props.page <= 1}
        onClick={() => {
          props.onChange(props.page - 1);
        }}>
        {t().common.pager.previous()}
      </button>
      <span>{status()}</span>
      <button
        type="button"
        disabled={props.page >= props.total}
        onClick={() => {
          props.onChange(props.page + 1);
        }}>
        {t().common.pager.next()}
      </button>
    </nav>
  );
}

const parlaLink = (children: Element): Element => <a href={PARLA_URL}>{children}</a>;

export function Footer(): Element {
  const { t } = useParla([common]);
  return <footer class="footer">{t().common.footer({ year: YEAR, link: parlaLink })}</footer>;
}
