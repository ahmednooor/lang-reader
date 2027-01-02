import { expect, test } from '@playwright/test';

import { apiKey, dismissSheet, mockGemini, openReader, savePassage, seedKey } from './support';

test.beforeEach(async ({ page }) => {
  await mockGemini(page);
  await seedKey(page);
  await openReader(page);
});

test('places saved passages at the top left and settings at the top right', async ({ page }) => {
  const saved = page.getByRole('button', { name: 'Saved passages', exact: true });
  const settings = page.getByRole('button', { name: 'Settings', exact: true });
  const english = page.getByRole('button', { name: 'English', exact: true });
  const add = page.getByRole('button', { name: 'Add text', exact: true });
  const savedBox = await saved.boundingBox();
  const settingsBox = await settings.boundingBox();
  const englishBox = await english.boundingBox();
  const addBox = await add.boundingBox();
  const viewport = page.viewportSize();

  expect(savedBox && settingsBox && englishBox && addBox && viewport).toBeTruthy();
  expect(Math.abs(savedBox!.width - settingsBox!.width)).toBeLessThan(2);
  expect(Math.abs(savedBox!.height - settingsBox!.height)).toBeLessThan(2);
  expect(Math.abs(savedBox!.x - englishBox!.x)).toBeLessThan(2);
  expect(Math.abs(savedBox!.y - settingsBox!.y)).toBeLessThan(2);
  expect(
    Math.abs(settingsBox!.x + settingsBox!.width - (addBox!.x + addBox!.width)),
  ).toBeLessThan(2);
  expect(
    Math.abs(settingsBox!.y - (viewport!.height - addBox!.y - addBox!.height)),
  ).toBeLessThan(2);

  await saved.click();
  const backBox = await page.getByRole('button', { name: 'Back', exact: true }).boundingBox();
  const deleteAllBox = await page
    .getByRole('button', { name: 'Delete all', exact: true })
    .boundingBox();
  expect(backBox && deleteAllBox).toBeTruthy();
  expect(Math.abs(backBox!.x - savedBox!.x)).toBeLessThan(2);
  expect(Math.abs(backBox!.y - savedBox!.y)).toBeLessThan(2);
  expect(Math.abs(backBox!.width - savedBox!.width)).toBeLessThan(2);
  expect(Math.abs(backBox!.height - savedBox!.height)).toBeLessThan(2);
  expect(Math.abs(deleteAllBox!.y - backBox!.y)).toBeLessThan(2);
  expect(Math.abs(deleteAllBox!.height - backBox!.height)).toBeLessThan(2);
  expect(Math.abs(deleteAllBox!.x + deleteAllBox!.width - (addBox!.x + addBox!.width))).toBeLessThan(
    2,
  );
});

test('returns home from an empty cache', async ({ page }) => {
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByText('No saved passages.')).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Saved passages', exact: true })).toBeVisible();
  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();
});

test('opens a saved passage on the home screen', async ({ page }) => {
  const calls = await mockGemini(page);
  await savePassage(page, 'Hello world');
  expect(calls).toHaveLength(1);

  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  await page.getByRole('button', { name: 'Clear', exact: true }).nth(1).click();
  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();

  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  await page.getByRole('button', { name: 'Hello world', exact: true }).click();

  await expect(page.getByRole('button', { name: 'Saved passages', exact: true })).toBeVisible();
  await expect(page.getByText('Hello', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('world', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  expect(calls).toHaveLength(1);
});

test('deletes one saved passage', async ({ page }) => {
  await savePassage(page, 'Hello world');
  await savePassage(page, 'Good night');
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();

  const hello = page.getByRole('button', { name: 'Hello world', exact: true });
  const night = page.getByRole('button', { name: 'Good night', exact: true });
  await expect(hello).toContainText('English reading of Hello world');
  await expect(night).toContainText('English reading of Good night');
  await page.getByRole('button', { name: 'Delete Hello world', exact: true }).click();
  await expect(page.getByText('Delete this passage?')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(hello).toBeVisible();

  await page.getByRole('button', { name: 'Delete Hello world', exact: true }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();

  await expect(hello).toHaveCount(0);
  await expect(night).toContainText('English reading of Good night');
  await night.click();

  await expect(page.getByText('Good', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('night', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('English reading of Good night')).toBeVisible();
  await expect(page.getByText('English reading of Hello world')).toHaveCount(0);

  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Good night', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hello world', exact: true })).toHaveCount(0);
});

test('deletes every saved passage and keeps the key', async ({ page }) => {
  await savePassage(page, 'Hello world');
  await savePassage(page, 'Good night');
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await page.getByRole('button', { name: 'Delete all', exact: true }).click();
  await expect(page.getByText('Delete all saved passages?')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Good night', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Delete all', exact: true }).click();
  await page.getByRole('button', { name: 'Delete all', exact: true }).nth(1).click();

  await expect(page.getByText('No saved passages.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hello world', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Good night', exact: true })).toHaveCount(0);

  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Saved passages', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible({
    timeout: 20_000,
  });
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByText('No saved passages.')).toBeVisible();

  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByPlaceholder('Paste your Gemini API key')).toHaveValue(apiKey);
  await dismissSheet(page);
  await expect(page.getByRole('button', { name: 'English', exact: true })).toBeVisible();
});
