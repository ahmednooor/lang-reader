import { expect, test } from '@playwright/test';

import { dismissSheet, openReader } from './support';

test('dismisses the passage sheet without saving', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'Add text' }).click();
  await expect(
    page.getByText('Enter a passage from the language you want to learn here.'),
  ).toBeVisible();

  await page.getByPlaceholder('Type or paste a passage').fill('unsaved words');
  await dismissSheet(page);

  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();
  await expect(page.getByText('unsaved words')).toHaveCount(0);
});

test('keeps the cursor in the passage field', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'Add text' }).click();

  const field = page.getByPlaceholder('Type or paste a passage');
  await expect(field).toBeFocused();
  await field.click();
  await expect(field).toBeFocused();

  const box = await field.boundingBox();
  expect(box).toBeTruthy();
  await page.mouse.click(box!.x + 24, box!.y - 8);
  await expect(field).not.toBeFocused();

  await field.click();
  await expect(field).toBeFocused();
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();
});
