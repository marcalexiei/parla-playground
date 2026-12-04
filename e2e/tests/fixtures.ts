import { expect, test as base } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import type { AdapterId } from '@showcase/kit/adapters.ts';
import { pageHref } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';

interface Fixtures {
  /** Opens a page of an adapter's app, once it has rendered. */
  open: (adapter: AdapterId, id: PageId) => Promise<void>;
  /** The scenario's live demo. */
  demo: Locator;
}

export const test = base.extend<Fixtures>({
  // An error logged or thrown fails the test, even if every assertion passed.
  page: async ({ page }, use) => {
    const errors: Array<string> = [];
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    await use(page);
    expect(errors).toEqual([]);
  },
  open: async ({ page }, use) => {
    await use(async (adapter, id) => {
      await page.goto(`${adapter}/${pageHref(id)}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  },
  demo: async ({ page }, use) => {
    await use(page.locator('.demo'));
  },
});

export { expect } from '@playwright/test';

/** Picks a locale in the header, as a reader does. */
export async function switchLocale(page: Page, locale: string): Promise<void> {
  await page.locator('.locale-switcher > button').click();
  await page.locator(`#locales button[lang="${locale}"]`).click();
}
