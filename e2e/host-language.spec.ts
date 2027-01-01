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
  const italian = page.getByRole('button', { name: 'Italiano' });
  await expect(norsk).toBeVisible();
  await expect(urdu).toBeVisible();
  await italian.scrollIntoViewIfNeeded();
  await expect(italian).toBeVisible();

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

const hostLanguages = [
  { label: 'English', hint: 'Click add icon to add a passage', settings: 'Settings', apiKey: 'Gemini API key' },
  { label: 'Norsk bokmål', hint: 'Trykk på pluss', settings: 'Innstillinger', apiKey: 'Gemini API-nøkkel' },
  { label: 'اردو', hint: 'جمع کے نشان پر ٹیپ', settings: 'ترتیبات', apiKey: 'Gemini API کلید' },
  { label: '中文', hint: '点击添加图标', settings: '设置', apiKey: 'Gemini API 密钥' },
  { label: 'हिन्दी', hint: 'जोड़ने के चिह्न पर टैप', settings: 'सेटिंग्स', apiKey: 'Gemini API कुंजी' },
  { label: 'Español', hint: 'Pulsa el icono de añadir', settings: 'Ajustes', apiKey: 'Clave de API de Gemini' },
  { label: 'العربية', hint: 'اضغط علامة الإضافة', settings: 'الإعدادات', apiKey: 'مفتاح Gemini API' },
  { label: 'Français', hint: "Appuyez sur l'icône d'ajout", settings: 'Réglages', apiKey: 'Clé API Gemini' },
  { label: 'বাংলা', hint: 'যোগ চিহ্নে ট্যাপ করে', settings: 'সেটিংস', apiKey: 'Gemini API কী' },
  { label: 'Português', hint: 'Toque no ícone de adicionar', settings: 'Configurações', apiKey: 'Chave de API do Gemini' },
  { label: 'Bahasa Indonesia', hint: 'Ketuk ikon tambah', settings: 'Setelan', apiKey: 'Kunci API Gemini' },
  { label: 'Русский', hint: 'Нажмите значок добавления', settings: 'Настройки', apiKey: 'Ключ API Gemini' },
  { label: 'Deutsch', hint: 'Tippe auf das Plus', settings: 'Einstellungen', apiKey: 'Gemini-API-Schlüssel' },
  { label: '日本語', hint: '追加アイコンをタップして', settings: '設定', apiKey: 'Gemini API キー' },
  { label: 'Tiếng Việt', hint: 'Nhấn biểu tượng thêm', settings: 'Cài đặt', apiKey: 'Khóa API Gemini' },
  { label: 'Kiswahili', hint: 'Gonga aikoni ya kuongeza', settings: 'Mipangilio', apiKey: 'Ufunguo wa API wa Gemini' },
  { label: 'Hausa', hint: 'Taɓa alamar ƙara', settings: 'Saituna', apiKey: 'Mabuɗin API na Gemini' },
  { label: 'Türkçe', hint: 'Öğrenmek istediğin dilden', settings: 'Ayarlar', apiKey: 'Gemini API anahtarı' },
  { label: 'Filipino', hint: 'I-tap ang icon ng pagdagdag', settings: 'Mga setting', apiKey: 'Gemini API key' },
  { label: 'தமிழ்', hint: 'நீங்கள் கற்க விரும்பும் மொழியில்', settings: 'அமைப்புகள்', apiKey: 'Gemini API விசை' },
  { label: 'فارسی', hint: 'برای افزودن متنی به زبانی که می‌خواهید بیاموزید', settings: 'تنظیمات', apiKey: 'کلید API جمینی' },
  { label: '한국어', hint: '추가 아이콘을 눌러', settings: '설정', apiKey: 'Gemini API 키' },
  { label: 'አማርኛ', hint: 'መማር በምትፈልገው ቋንቋ', settings: 'ቅንብሮች', apiKey: 'የ Gemini API ቁልፍ' },
  { label: 'ไทย', hint: 'แตะไอคอนเพิ่ม', settings: 'การตั้งค่า', apiKey: 'คีย์ API ของ Gemini' },
  { label: 'Italiano', hint: "Tocca l'icona di aggiunta", settings: 'Impostazioni', apiKey: 'Chiave API Gemini' },
] as const;

for (const language of hostLanguages) {
  test(`switches the interface to ${language.label}`, async ({ page }) => {
    await openReader(page);
    await page.getByRole('button', { name: 'English' }).click();
    const option = page
      .getByRole('dialog')
      .getByRole('button', { name: language.label, exact: true });
    await option.scrollIntoViewIfNeeded();
    await option.click();

    await expect(page.getByText(language.hint)).toBeVisible();
    await expect(page.getByText('Lang Reader', { exact: true }).first()).toBeVisible();
    const settings = page.getByRole('button', { name: language.settings, exact: true });
    await expect(settings).toBeVisible();
    await settings.click();
    await expect(page.getByText(language.apiKey, { exact: true })).toBeVisible();
  });
}
