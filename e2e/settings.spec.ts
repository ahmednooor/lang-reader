import { expect, test } from '@playwright/test';

import { apiKey, dismissSheet, openReader } from './support';

test('saves a Gemini API key', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'Settings' }).click();

  const field = page.getByPlaceholder('Paste your Gemini API key');
  await field.fill(apiKey);
  await dismissSheet(page);
  await expect(page.getByText('Gemini API key', { exact: true })).toHaveCount(0);

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(field).toHaveValue(apiKey);
  await expect(page.getByText('Source', { exact: true })).toBeVisible();
  const source = page.getByText('https://github.com/ahmednooor/lang-reader');
  await expect(source).toBeVisible();
  const popup = page.waitForEvent('popup');
  await source.click();
  expect((await popup).url()).toBe('https://github.com/ahmednooor/lang-reader');
});

test('keeps the key across a reload', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByPlaceholder('Paste your Gemini API key').fill(apiKey);
  await dismissSheet(page);

  await page.reload();
  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear' })).toHaveCount(0);

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByPlaceholder('Paste your Gemini API key')).toHaveValue(apiKey);
});
