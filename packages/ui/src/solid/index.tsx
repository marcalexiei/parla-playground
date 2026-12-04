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
  const busy = (): boolean => (props.pending ?? null) !== null;
  return (
    <div class="picker locale-switcher">
      <button
        type="button"
        popovertarget="locales"
        lang={locale()}
        aria-label={`${ownName(locale())}, ${t().common.locale.label()}`}
        aria-busy={busy() ? 'true' : 'false'}
        class={{ pending: busy() }}>
        {ownName(locale())}
      </button>
      <ul id="locales" popover="auto">
        <For each={locales()}>
          {(option) => (
            <li>
              <button
                type="button"
                lang={option}

                aria-current={option === locale() ? 'true' : undefined}
                aria-busy={option === props.pending ? 'true' : undefined}
                popovertarget="locales"
                popovertargetaction="hide"
                onClick={() => {
                  props.onSelect(option);
                }}>
                {ownName(option)}
              </button>
            </li>
          )}
        </For>
      </ul>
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
  return (
    <footer class="footer">
      {t().common.footer({ year: YEAR, link: parlaLink })}
      <small>{t().common.translations()}</small>
    </footer>
  );
}
