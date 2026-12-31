import type { Strings } from './en';

export const ur = {
  appName: 'Lang Reader',
  addText: 'متن شامل کریں',
  editText: 'متن میں ترمیم',
  reset: 'ری سیٹ',
  settings: 'ترتیبات',
  version: 'ورژن 0.1',
  apiKey: 'Gemini API کلید',
  apiKeyPlaceholder: 'Gemini API کلید چسپاں کریں (چسپاں کرتے ہی محفوظ ہو جاتی ہے)',
  missingApiKey: 'ترتیبات میں Gemini API کلید شامل کریں۔',
  resetCache: 'ترجمے کی کیش صاف کریں',
  resetCacheHint:
    'اس سے تمام عبارتوں کی ترجمہ کیش صاف ہو جائے گی۔ API کلید متاثر نہیں ہوگی۔',
  resetConfirm: 'کیا یہ عبارت ری سیٹ کریں؟',
  cancel: 'منسوخ',
  emptyHint:
    'جمع کے نشان پر ٹیپ کر کے اپنی زبان کی عبارت شامل کریں۔ عبارت کے کسی بھی حصے پر ٹیپ کریں تو اس کے لفظی معنی، سیاق و سباق کے معنی اور ایک مثال دیکھ سکیں گے۔\n\nایپ استعمال کرنے کے لیے ترتیبات میں Gemini API کلید شامل کریں۔ اگر آپ کے پاس نہیں ہے تو گوگل پر تلاش کریں کہ وہ کیسے حاصل کی جاتی ہے۔',
  passagePlaceholder: 'عبارت لکھیں یا چسپاں کریں',
  save: 'محفوظ کریں',
  enterYourText: 'اپنی عبارت یہاں لکھیں۔',
  emptyPassage: 'پہلے عبارت لکھیں۔',
  passageError: 'یہ عبارت نہیں پڑھی جا سکی۔ دوبارہ کوشش کریں۔',
  literalMeaning: 'لفظی',
  contextualMeaning: 'سیاق میں',
  example: 'اردو میں مثال',
  targetExample: 'عبارت کی زبان میں مثال',
  completeTranslation: 'مکمل ترجمہ',
} satisfies Strings;
