import { expect, type Page, type Route } from '@playwright/test';

export const apiKey = 'gemini-test-key';

const hosts = {
  en: {
    translation: (passage: string) => `English reading of ${passage}`,
    literal: 'literal',
    contextual: 'contextual',
    example: 'An English example.',
  },
  nb: {
    translation: (passage: string) => `Norsk lesing av ${passage}`,
    literal: 'ordrett',
    contextual: 'sammenheng',
    example: 'Et norsk eksempel.',
  },
  ur: {
    translation: (passage: string) => `اردو ترجمہ ${passage}`,
    literal: 'لفظی',
    contextual: 'سیاق',
    example: 'اردو مثال۔',
  },
} as const;

export type Host = keyof typeof hosts;

export type GeminiCall = { passage: string; host: Host };

export async function openReader(page: Page) {
  await page.goto('/');
  await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible({
    timeout: 20_000,
  });
}

export async function seedKey(page: Page, key = apiKey) {
  await page.addInitScript((value) => {
    localStorage.setItem('gemini-api-key', value);
  }, key);
}

export async function dismissSheet(page: Page) {
  await page
    .locator('[data-truesheet-overlay][data-open="true"]')
    .click({ position: { x: 8, y: 8 } });
}

export async function mockGemini(page: Page) {
  const calls: GeminiCall[] = [];
  await page.route('**/generativelanguage.googleapis.com/**', (route) =>
    fulfillGemini(route, calls),
  );
  return calls;
}

async function fulfillGemini(route: Route, calls: GeminiCall[]) {
  if (route.request().method() === 'OPTIONS') {
    await route.fulfill({
      status: 204,
      headers: corsHeaders(route),
    });
    return;
  }
  const call = readCall(route.request().postData() ?? '');
  calls.push(call);
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    headers: corsHeaders(route),
    body: JSON.stringify(geminiBody(call)),
  });
}

function corsHeaders(route: Route) {
  const requested = route.request().headers()['access-control-request-headers'];
  return {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': requested || '*',
  };
}

function readCall(raw: string): GeminiCall {
  const parts: string[] = [];
  collectText(JSON.parse(raw), parts);
  const prompt = parts.find((part) => part.startsWith('Passage:\n')) ?? '';
  const passage = prompt.match(/^Passage:\n([\s\S]*?)\n\nTask:/)?.[1] ?? '';
  const host: Host = prompt.includes('Norwegian Bokmål')
    ? 'nb'
    : prompt.includes('Urdu')
      ? 'ur'
      : 'en';
  return { passage, host };
}

function collectText(value: unknown, into: string[]) {
  if (typeof value === 'string') into.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectText(item, into));
  else if (value && typeof value === 'object')
    Object.values(value).forEach((item) => collectText(item, into));
}

function geminiBody(call: GeminiCall) {
  const copy = hosts[call.host];
  const rtl = /[\u0590-\u08FF]/.test(call.passage);
  const tokens = (call.passage.match(/ +|\n|[^\s]+/g) ?? []).map((token) => ({
    token,
    literalMeaning: token.trim() ? `${copy.literal} ${token}` : 'space',
    contextualMeaning: token.trim() ? `${copy.contextual} ${token}` : 'space',
    example: copy.example,
    targetExample: 'Ejemplo.',
  }));
  return {
    candidates: [
      {
        content: {
          role: 'model',
          parts: [
            {
              text: JSON.stringify({
                language: rtl ? 'Arabic' : 'English',
                direction: rtl ? 'rtl' : 'ltr',
                translation: copy.translation(call.passage),
                tokens,
              }),
            },
          ],
        },
      },
    ],
  };
}

export async function savePassage(page: Page, text: string) {
  await page
    .getByRole('button', {
      name: /^(Add text|Edit text|Legg til tekst|Rediger tekst|متن شامل کریں|متن میں ترمیم)$/,
    })
    .click();
  await page.getByRole('textbox').fill(text);
  await page.getByRole('button', { name: /^(Save|Lagre|محفوظ کریں)$/ }).click();
  await expect(
    page.getByText(/^(Complete translation|Full oversettelse|مکمل ترجمہ)$/),
  ).toBeVisible();
}

export async function chooseLanguage(page: Page, from: string, to: string) {
  await page.getByRole('button', { name: from }).click();
  await page.getByRole('button', { name: to }).click();
}

export function luma(color: string) {
  const channels = color.match(/\d+/g)?.map(Number) ?? [];
  return channels.slice(0, 3).reduce((sum, channel) => sum + channel, 0) / 3;
}

export async function surfaceColors(page: Page, text: string) {
  return page.getByText(text, { exact: true }).first().evaluate((el) => {
    const color = getComputedStyle(el).color;
    let node = el.parentElement;
    let background = 'transparent';
    while (node) {
      const next = getComputedStyle(node).backgroundColor;
      if (next && next !== 'rgba(0, 0, 0, 0)' && next !== 'transparent') {
        background = next;
        break;
      }
      node = node.parentElement;
    }
    return { color, background };
  });
}
