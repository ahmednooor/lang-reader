import { expect, test } from '@playwright/test';

import {
  apiKey,
  chooseLanguage,
  dismissSheet,
  mockGemini,
  openReader,
  savePassage,
  seedKey,
} from './support';

test.beforeEach(async ({ page }) => {
  await mockGemini(page);
  await seedKey(page);
});

test('reads a new passage', async ({ page }) => {
  await openReader(page);
  await savePassage(page, 'Hello world');

  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  await expect(page.getByText('Hello', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('world', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'English' })).toBeVisible();
});

test('keeps an English passage left to right when the interface is Urdu', async ({
  page,
}) => {
  await openReader(page);
  await savePassage(page, 'مرحبا بالعالم');

  const arabic = page.getByText('مرحبا', { exact: true }).first();
  await expect.poll(async () => directionOf(arabic)).toBe('rtl');
  await arabic.click();
  await expect(page.getByText('Ejemplo.')).toHaveCSS('direction', 'rtl');

  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Reset' }).click();
  await page.getByRole('button', { name: 'Reset' }).nth(1).click();
  await chooseLanguage(page, 'English', 'اردو');
  await savePassage(page, 'Hello world');

  await expect(page.getByText('مکمل ترجمہ')).toBeVisible();
  await expect(page.getByText('اردو ترجمہ Hello world')).toBeVisible();
  await expect
    .poll(async () => directionOf(page.getByText('Hello', { exact: true }).first()))
    .toBe('ltr');
});

test('inspects one word and then another', async ({ page }) => {
  await openReader(page);
  await savePassage(page, 'Hello world');

  const hello = page.getByText('Hello', { exact: true }).first();
  await hello.click();
  const card = page.getByText('literal Hello', { exact: true });
  await expect(card).toBeVisible();
  await expect(page.getByText('Literal', { exact: true })).toBeVisible();
  await expect(page.getByText('Contextual', { exact: true })).toBeVisible();
  await expect(page.getByText('contextual Hello', { exact: true })).toBeVisible();
  await expect(page.getByText('Example in English')).toBeVisible();
  await expect(page.getByText('An English example.')).toBeVisible();
  await expect(page.getByText('Example in the passage language')).toBeVisible();
  await expect(page.getByText('Ejemplo.')).toBeVisible();

  const helloBox = await hello.boundingBox();
  const cardBox = await card.boundingBox();
  expect(helloBox).toBeTruthy();
  expect(cardBox).toBeTruthy();
  expect(cardBox!.y).toBeGreaterThan(helloBox!.y);

  await page.getByText('world', { exact: true }).first().click();
  await expect(page.getByText('literal world', { exact: true })).toBeVisible();
  await expect(card).toHaveCount(0);
});

test('keeps a separate reading per host language', async ({ page }) => {
  const calls = await mockGemini(page);
  await openReader(page);
  await savePassage(page, 'Hello world');
  expect(calls).toHaveLength(1);

  await page.getByText('Hello', { exact: true }).first().click();
  await expect(page.getByText('literal Hello', { exact: true })).toBeVisible();

  await chooseLanguage(page, 'English', 'Norsk bokmål');
  await expect(page.getByText('literal Hello')).toHaveCount(0);
  await expect(page.getByText('Full oversettelse')).toBeVisible();
  await expect(page.getByText('Norsk lesing av Hello world')).toBeVisible();
  expect(calls).toHaveLength(2);
  expect(calls[1]?.host).toBe('nb');

  await page.getByText('Hello', { exact: true }).first().click();
  await expect(page.getByText('Ordrett', { exact: true })).toBeVisible();
  await expect(page.getByText('ordrett Hello', { exact: true })).toBeVisible();
  await expect(page.getByText('Eksempel på norsk')).toBeVisible();
  await expect(page.getByText('Et norsk eksempel.')).toBeVisible();
  await expect(page.getByText('Eksempel på tekstens språk')).toBeVisible();

  await chooseLanguage(page, 'Norsk bokmål', 'English');
  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  expect(calls).toHaveLength(2);

  await page.getByRole('button', { name: 'Edit text' }).click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  expect(calls).toHaveLength(2);
});

test('edits the current passage', async ({ page }) => {
  await openReader(page);
  await savePassage(page, 'Hello world');

  await page.getByRole('button', { name: 'Edit text' }).click();
  const field = page.getByRole('textbox');
  await expect(field).toHaveValue('Hello world');
  await field.fill('Good night');
  await page.getByRole('button', { name: 'Save', exact: true }).click();

  await expect(page.getByText('English reading of Good night')).toBeVisible();
  await expect(page.getByText('Good', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('night', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Hello', { exact: true })).toHaveCount(0);
});

test('resets the passage and can cancel', async ({ page }) => {
  await openReader(page);
  await savePassage(page, 'Hello world');

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText('Reset this passage?')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByText('English reading of Hello world')).toBeVisible();

  await page.getByRole('button', { name: 'Reset' }).click();
  await page.getByRole('button', { name: 'Reset' }).nth(1).click();
  await expect(page.getByText('Click add icon to add a passage')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reset' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'English' })).toBeVisible();

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByPlaceholder('Paste your Gemini API key')).toHaveValue(apiKey);
});

test('clears the translation cache without the key or language', async ({ page }) => {
  const calls = await mockGemini(page);
  await openReader(page);
  await savePassage(page, 'Hello world');
  expect(calls).toHaveLength(1);

  await page.getByRole('button', { name: 'Saved passages', exact: true }).click();
  await page.getByRole('button', { name: 'Delete all', exact: true }).click();
  await page.getByRole('button', { name: 'Delete all', exact: true }).nth(1).click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();

  await page.getByRole('button', { name: 'Edit text' }).click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('English reading of Hello world')).toBeVisible();
  expect(calls).toHaveLength(2);

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByPlaceholder('Paste your Gemini API key')).toHaveValue(apiKey);
  await dismissSheet(page);
  await expect(page.getByRole('button', { name: 'English' })).toBeVisible();
});

test('opening either sheet closes the word card', async ({ page }) => {
  await openReader(page);
  await savePassage(page, 'Hello world');
  await page.getByText('Hello', { exact: true }).first().click();
  await expect(page.getByText('literal Hello', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByText('literal Hello')).toHaveCount(0);
  await expect(page.getByText('Gemini API key', { exact: true })).toBeVisible();
  await dismissSheet(page);

  await page.getByText('Hello', { exact: true }).first().click();
  await expect(page.getByText('literal Hello', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Edit text' }).click();
  await expect(page.getByText('literal Hello')).toHaveCount(0);
  await expect(page.getByPlaceholder('Type or paste a passage')).toBeVisible();
  await expect(page.getByText('Gemini API key', { exact: true })).toHaveCount(0);
});

function directionOf(locator: { evaluate: (fn: (el: HTMLElement) => string) => Promise<string> }) {
  return locator.evaluate((el) => {
    let node: HTMLElement | null = el;
    while (node) {
      if (getComputedStyle(node).direction === 'rtl') return 'rtl';
      node = node.parentElement;
    }
    return 'ltr';
  });
}
