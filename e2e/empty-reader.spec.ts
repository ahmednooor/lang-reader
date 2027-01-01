import { expect, test } from '@playwright/test';

test('opens the empty reader', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible({
    timeout: 20_000,
  });

  const hint = page.getByText('Click add icon to add a passage');
  await expect(hint).toBeVisible();
  await expect(hint).toHaveCSS('text-align', 'center');

  const english = page.getByRole('button', { name: 'English' });
  const settings = page.getByRole('button', { name: 'Settings' });
  const add = page.getByRole('button', { name: 'Add text' });
  await expect(english).toBeVisible();
  await expect(settings).toBeVisible();
  await expect(add).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear' })).toHaveCount(0);

  const englishBox = await english.boundingBox();
  const addBox = await add.boundingBox();
  expect(englishBox).not.toBeNull();
  expect(addBox).not.toBeNull();
  expect(englishBox!.x).toBeLessThan(addBox!.x);
  expect(Math.abs(englishBox!.height - addBox!.height)).toBeLessThan(2);
});
