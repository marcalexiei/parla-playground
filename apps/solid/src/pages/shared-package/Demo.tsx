import { useParla } from '@parlajs/solid';
import { common } from '@playground/ui/namespaces/common.js';
import { Pagination } from '@playground/ui/solid';
import { createSignal } from 'solid-js';
import type { Element } from 'solid-js';

const TOTAL = 12;

export function SharedPackageDemo(): Element {
  // The package's own namespace object, used here as the app's own.
  const { t } = useParla([common]);
  const [page, setPage] = createSignal(1);
  return (
    <>
      <Pagination
        page={page()}
        total={TOTAL}
        onChange={(next) => {
          setPage(next);
        }}
      />
      <p class="output">{t().common.pager.status({ page: page(), total: TOTAL })}</p>
    </>
  );
}
