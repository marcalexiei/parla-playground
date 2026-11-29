import { useParla } from '@parlajs/solid';
import { createSignal, Loading, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { LoadingNote } from '../../lab/LoadingNote.jsx';
import { account } from '../../parla/namespaces/account.js';
import { lazy } from '../../parla/namespaces/lazy.js';

const lastLogin = new Date(Date.now() - 26 * 60 * 60 * 1000);

/** Nothing loaded `account` yet: the first read of `t` waits until its chunk arrives. */
function Account(): Element {
  const { t } = useParla([account]);
  return (
    <section class="card">
      <h2>{t().account.title()}</h2>
      <p>{t().account.greeting({ name: 'Ada' })}</p>
      <p>{t().account.notifications({ count: 2 })}</p>
      <p class="muted">{t().account.lastLogin({ when: lastLogin })}</p>
    </section>
  );
}

/** `lazy` was loaded by the route loader in `routes.ts`, so this never waits. */
export function LazyDemo(): Element {
  const { t } = useParla([lazy]);
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <p>{t().lazy.loaded()}</p>
      <button
        type="button"
        aria-expanded={open() ? 'true' : 'false'}
        onClick={() => {
          setOpen((wasOpen) => !wasOpen);
        }}>
        {open() ? t().lazy.hide() : t().lazy.show()}
      </button>
      <Show when={open()}>
        <Loading fallback={<LoadingNote>{t().lazy.suspending()}</LoadingNote>}>
          <Account />
        </Loading>
      </Show>
      <p class="muted">{t().lazy.cached()}</p>
    </>
  );
}
