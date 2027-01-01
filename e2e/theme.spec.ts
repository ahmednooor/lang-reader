import { expect, test } from '@playwright/test';

import {
  dismissSheet,
  luma,
  mockGemini,
  openReader,
  savePassage,
  seedKey,
  surfaceColors,
} from './support';

test.describe('dark theme', () => {
  test.use({ colorScheme: 'dark' });

  test('follows a dark system theme', async ({ page }) => {
    await mockGemini(page);
    await seedKey(page);
    await openReader(page);

    await expect
      .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).background))
      .toBeLessThan(40);
    await expect
      .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).color))
      .toBeGreaterThan(200);

    await page.getByRole('button', { name: 'Settings' }).click();
    await expect
      .poll(async () => luma((await surfaceColors(page, 'Settings')).background))
      .toBeLessThan(40);
    await expect
      .poll(async () => luma((await surfaceColors(page, 'Settings')).color))
      .toBeGreaterThan(200);

    await page.locator('[data-truesheet-overlay][data-open="true"]').click({
      position: { x: 8, y: 8 },
    });
    await savePassage(page, 'Hello world');
    await page.getByText('Hello', { exact: true }).first().click();
    await expect
      .poll(async () => luma((await surfaceColors(page, 'literal Hello')).background))
      .toBeLessThan(40);
    await expect
      .poll(async () => luma((await surfaceColors(page, 'literal Hello')).color))
      .toBeGreaterThan(200);
  });
});

test('follows a light system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await openReader(page);

  await expect
    .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).background))
    .toBeGreaterThan(240);
  await expect
    .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).color))
    .toBeLessThan(40);
});

test('overrides the system theme and keeps the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await openReader(page);

  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: 'Dark', exact: true }).click();
  await dismissSheet(page);
  await expect
    .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).background))
    .toBeLessThan(40);

  await page.reload();
  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible({
    timeout: 20_000,
  });
  await expect
    .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).background))
    .toBeLessThan(40);

  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toHaveClass(/bg-secondary/);
  await page.getByRole('button', { name: 'System', exact: true }).click();
  await dismissSheet(page);
  await expect
    .poll(async () => luma((await surfaceColors(page, 'Lang Reader')).background))
    .toBeGreaterThan(240);
});
