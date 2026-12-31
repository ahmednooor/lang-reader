import { expect, test } from '@playwright/test';

import { apiKey, dismissSheet, openReader } from './support';

test('opens the language menu', async ({ page }) => {
  await openReader(page);

  const english = page.getByRole('button', { name: 'English' });
  const add = page.getByRole('button', { name: 'Add text' });
  const englishBox = await english.boundingBox();
  const addBox = await add.boundingBox();
  const viewport = page.viewportSize();
  expect(englishBox).toBeTruthy();
  expect(addBox).toBeTruthy();
  expect(viewport).toBeTruthy();
  expect(
    Math.abs(englishBox!.x - (viewport!.width - (addBox!.x + addBox!.width))),
  ).toBeLessThan(2);

  await english.click();
  const norsk = page.getByRole('button', { name: 'Norsk bokmål' });
  const urdu = page.getByRole('button', { name: 'اردو' });
  await expect(norsk).toBeVisible();
  await expect(urdu).toBeVisible();

  const optionBox = await norsk.boundingBox();
  expect(optionBox).toBeTruthy();
  expect(optionBox!.y).toBeLessThan(englishBox!.y);

  const marked = await page
    .getByRole('button', { name: 'English' })
    .nth(1)
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  const plain = await norsk.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(marked).not.toBe(plain);
});

test('switches the interface to Norwegian', async ({ page }) => {
  await openReader(page);
  const before = await page.getByRole('button', { name: 'English' }).boundingBox();
  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Norsk bokmål' }).click();

  await expect(page.getByText('Trykk på pluss')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Innstillinger' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Legg til tekst' })).toBeVisible();
  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible();

  const after = await page.getByRole('button', { name: 'Norsk bokmål' }).boundingBox();
  expect(before).toBeTruthy();
  expect(after).toBeTruthy();
  expect(after!.width).toBeGreaterThan(before!.width);

  await page.getByRole('button', { name: 'Innstillinger' }).click();
  await expect(page.getByText('Gemini API-nøkkel')).toBeVisible();
});

test('switches the interface to Urdu', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'اردو' }).click();

  await expect(page.getByText('جمع کے نشان پر ٹیپ')).toBeVisible();
  await expect(page.getByRole('button', { name: 'ترتیبات' })).toBeVisible();

  await page.getByRole('button', { name: 'ترتیبات' }).click();
  await expect(page.getByText('Gemini API کلید', { exact: true })).toBeVisible();
});

test('keeps the host language across a reload', async ({ page }) => {
  await openReader(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByPlaceholder('Paste your Gemini API key').fill(apiKey);
  await dismissSheet(page);

  await page.getByRole('button', { name: 'English' }).click();
  await page.getByRole('button', { name: 'Norsk bokmål' }).click();
  await page.reload();

  await expect(page.getByText('Trykk på pluss')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Nullstill' })).toHaveCount(0);

  await page.getByRole('button', { name: 'Innstillinger' }).click();
  await expect(
    page.getByPlaceholder('Lim inn Gemini API-nøkkelen'),
  ).toHaveValue(apiKey);
});
