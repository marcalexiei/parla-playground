import { adapterIds, adapters } from '@showcase/kit/adapters.ts';

import en from '../../packages/kit/locales/en/shell.json' with { type: 'json' };
import it from '../../packages/kit/locales/it/shell.json' with { type: 'json' };
import ja from '../../packages/kit/locales/ja/shell.json' with { type: 'json' };

import { expect, switchLocale, test } from './fixtures.ts';

for (const adapter of adapterIds) {
  test.describe(adapters[adapter].name, () => {
    test('a locale switch translates the page and is remembered', async ({ page, open }) => {
      await open(adapter, 'plurals');
      await switchLocale(page, 'it');
      const heading = page.getByRole('heading', { level: 1 });
      await expect(heading).toHaveText(it.pages.plurals.title);
      await expect(page.locator('html')).toHaveAttribute('lang', 'it');
      await page.reload();
      await expect(heading).toHaveText(it.pages.plurals.title);
    });

    test('Arabic reads right to left', async ({ page, open }) => {
      await open(adapter, 'home');
      await switchLocale(page, 'ar');
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await switchLocale(page, 'en');
      await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    });

    test('a slow switch keeps the old text until every chunk is ready', async ({ page, open }) => {
      await open(adapter, 'components');
      await page.getByRole('button', { name: `0 sec, ${en.lab.delay}` }).click();
      await page.locator('#delays').getByRole('button', { name: '1 sec' }).click();
      await switchLocale(page, 'ja');
      const heading = page.getByRole('heading', { level: 1 });
      await expect(page.locator('.lab-bar')).toHaveAttribute('data-switching');
      await expect(heading).toHaveText(en.pages.components.title);
      await expect(heading).toHaveText(ja.pages.components.title);
      await expect(page.locator('.lab-bar')).not.toHaveAttribute('data-switching');
    });
  });
}
