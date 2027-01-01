import type { Strings } from './en';

export const fa = {
  appName: 'Lang Reader',
  addText: 'افزودن متن',
  editText: 'ویرایش متن',
  reset: 'بازنشانی',
  settings: 'تنظیمات',
  version: 'نسخه 0.1',
  apiKey: 'کلید API جمینی',
  apiKeyPlaceholder: 'کلید API جمینی را بچسبانید (با چسباندن ذخیره می‌شود)',
  missingApiKey: 'در تنظیمات یک کلید API جمینی اضافه کنید.',
  resetCache: 'پاک کردن حافظهٔ ترجمه‌ها',
  resetCacheHint:
    'این کار حافظهٔ ترجمهٔ همهٔ متن‌ها را پاک می‌کند. کلید API شما دست نمی‌خورد.',
  resetConfirm: 'این متن بازنشانی شود؟',
  cancel: 'لغو',
  emptyHint:
    'برای افزودن متنی به زبان خود روی نشانهٔ افزودن بزنید. روی هر بخش بزنید تا معنی لغوی، معنی در بافت و یک مثال را ببینید.\n\nبرای استفاده از این برنامه در تنظیمات یک کلید API جمینی بگذارید. اگر ندارید، در گوگل جستجو کنید که چگونه تهیه می‌شود.',
  passagePlaceholder: 'متنی بنویسید یا بچسبانید',
  save: 'ذخیره',
  enterYourText: 'متن خود را اینجا بنویسید.',
  emptyPassage: 'نخست یک متن بنویسید.',
  passageError: 'آن متن خوانده نشد. دوباره تلاش کنید.',
  literalMeaning: 'لغوی',
  contextualMeaning: 'در بافت',
  example: 'مثال به فارسی',
  targetExample: 'مثال به زبان متن',
  completeTranslation: 'ترجمهٔ کامل',
} satisfies Strings;
