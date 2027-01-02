import { expect, test } from '@playwright/test';

import { apiKey, dismissSheet, mockGemini, openReader, savePassage, seedKey } from './support';

test.beforeEach(async ({ page }) => {
  await mockGemini(page);
  await seedKey(page);
  await openReader(page);
});

test('places settings at the top right and saved passages beside the add button', async ({ page }) => {
  const settingsBox = (await page
    .getByRole('button', { name: 'Settings', exact: true })
    .boundingBox())!;
  const savedBox = (await page
    .getByRole('button', { name: 'Saved passages', exact: true })
    .boundingBox())!;
  const addBox = (await page.getByRole('button', { name: 'Add text', exact: true }).boundingBox())!;
  const viewport = page.viewportSize()!;

  expect(Math.abs(settingsBox.x + settingsBox.width - (addBox.x + addBox.width))).toBeLessThan(2);
  expect(Math.abs(settingsBox.y - (viewport.height - addBox.y - addBox.height))).toBeLessThan(2);
  expect(Math.abs(savedBox.y - addBox.y)).toBeLessThan(2);
  expect(Math.abs(addBox.x - (savedBox.x + savedBox.width) - 8)).toBeLessThan(2);
});

test('dismisses an empty list of saved passages', async ({ page }) => {
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByText('No saved passages.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Back', exact: true })).toHaveCount(0);
  await dismissSheet(page);
  await expect(page.getByText('No saved passages.')).toHaveCount(0);
  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();
});

test('scrolls a long list of saved passages', async ({ page }) => {
  for (let index = 0; index < 8; index += 1) await savePassage(page, `Passage ${index}`);
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();

  const newest = page.getByRole('button', { name: 'Passage 7', exact: true });
  const oldest = page.getByRole('button', { name: 'Passage 0', exact: true });
  await expect(newest).toBeInViewport();
  await expect(oldest).not.toBeInViewport();
  await newest.hover();
  await expect(async () => {
    await page.mouse.wheel(0, 600);
    await expect(oldest).toBeInViewport({ timeout: 500 });
  }).toPass();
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

  await expect(page.getByRole('button', { name: 'Hello world', exact: true })).toHaveCount(0);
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
  await expect(page.getByText(/^\d+\.$/)).toHaveText(['1.', '2.']);
  await page.getByRole('button', { name: 'Delete Hello world', exact: true }).click();
  await expect(page.getByText('Delete this passage?')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(hello).toBeVisible();

  await page.getByRole('button', { name: 'Delete Hello world', exact: true }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();

  await expect(hello).toHaveCount(0);
  await expect(page.getByText(/^\d+\.$/)).toHaveText(['1.']);
  await expect(night).toContainText('English reading of Good night');
  await night.click();

  await expect(night).toHaveCount(0);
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

  await dismissSheet(page);
  await expect(page.getByRole('button', { name: 'Saved passages', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible({
    timeout: 20_000,
  });
  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await expect(page.getByText('No saved passages.')).toBeVisible();

  await dismissSheet(page);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByPlaceholder('Paste your Gemini API key')).toHaveValue(apiKey);
  await dismissSheet(page);
  await expect(page.getByRole('button', { name: 'English', exact: true })).toBeVisible();
});
