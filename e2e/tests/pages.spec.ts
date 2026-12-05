import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { pageIds, paths } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';

import shell from '../../packages/kit/locales/en/shell.json' with { type: 'json' };

import { expect, test } from './fixtures.ts';

const title = (id: PageId): string => (id === 'home' ? shell.home.title : shell.pages[id].title);

for (const adapter of adapterIds) {
  test.describe(adapters[adapter].name, () => {
    for (const id of pageIds) {
      test(`${paths[id]} renders`, async ({ page, open }) => {
        await open(adapter, id);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(title(id));
        const link = page
          .getByRole('navigation', { name: shell.nav.label })
          .getByRole('link', { name: shell.nav[id], exact: true });
        await expect(link).toHaveAttribute('aria-current', 'page');
        // A page without a `[data-page]` rule in theme.css shows a blank icon.
        const icon = await link.evaluate(
          (anchor) => getComputedStyle(anchor, '::before').maskImage,
        );
        expect(icon).not.toBe('none');
      });
    }

    test('the nav opens every page', async ({ page, open }) => {
      await open(adapter, 'home');
      const nav = page.getByRole('navigation', { name: shell.nav.label });
      for (const id of pageIds) {
        await nav.getByRole('link', { name: shell.nav[id], exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`#${paths[id]}$`));
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(title(id));
      }
    });

    test('the overview links every scenario', async ({ page, open }) => {
      await open(adapter, 'home');
      const cards = page.locator('main .cards a');
      await expect(cards).toHaveCount(pageIds.length - 1);
      await cards.filter({ hasText: shell.pages.select.title }).click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(shell.pages.select.title);
    });

    const other = adapterIds.find((id) => id !== adapter) ?? adapter;

    test(`the adapter menu opens the same page in ${adapters[other].name}`, async ({
      page,
      open,
    }) => {
      await open(adapter, 'select');
      await page
        .getByRole('button', { name: `${adapters[adapter].name}, ${shell.adapters}` })
        .click();
      await page.locator(`#adapters a[data-framework="${other}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/#${paths.select}$`));
      await expect(page.locator('html')).toHaveAttribute('data-framework', other);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(shell.pages.select.title);
    });
  });
}
