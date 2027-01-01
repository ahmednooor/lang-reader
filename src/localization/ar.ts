import type { Strings } from './en';

export const ar = {
  appName: 'Lang Reader',
  addText: 'أضف نصًا',
  editText: 'حرّر النص',
  reset: 'إعادة تعيين',
  settings: 'الإعدادات',
  version: 'الإصدار 0.1',
  apiKey: 'مفتاح Gemini API',
  apiKeyPlaceholder: 'الصق مفتاح Gemini API (يُحفظ عند اللصق)',
  missingApiKey: 'أضف مفتاح Gemini API في الإعدادات.',
  resetCache: 'امسح ذاكرة الترجمات',
  resetCacheHint:
    'سيؤدي هذا إلى مسح ذاكرة الترجمات لكل النصوص. لن يتأثر مفتاح API.',
  resetConfirm: 'هل تعيد تعيين هذا النص؟',
  cancel: 'إلغاء',
  emptyHint:
    'اضغط علامة الإضافة لإدراج نص بلغتك. اضغط أي جزء منه لترى معناه الحرفي ومعناه في السياق ومثالًا.\n\nلاستخدام هذا التطبيق أضف مفتاح Gemini API في الإعدادات. إذا لم يكن لديك مفتاح، فابحث في غوغل عن طريقة الحصول عليه.',
  passagePlaceholder: 'اكتب نصًا أو الصقه',
  save: 'حفظ',
  enterYourText: 'أدخل نصك هنا.',
  emptyPassage: 'أدخل نصًا أولًا.',
  passageError: 'تعذرت قراءة هذا النص. حاول مرة أخرى.',
  literalMeaning: 'حرفي',
  contextualMeaning: 'في السياق',
  example: 'مثال بالعربية',
  targetExample: 'مثال بلغة النص',
  completeTranslation: 'الترجمة الكاملة',
} satisfies Strings;
