import type { Strings } from './en';

export const am = {
  appName: 'Lang Reader',
  addText: 'ጽሑፍ ጨምር',
  editText: 'ጽሑፍ አርም',
  reset: 'ዳግም አስጀምር',
  settings: 'ቅንብሮች',
  version: 'ሥሪት 0.1',
  apiKey: 'የ Gemini API ቁልፍ',
  apiKeyPlaceholder: 'የ Gemini API ቁልፍህን ለጥፍ (ሲለጠፍ ይቀመጣል)',
  missingApiKey: 'በቅንብሮች ውስጥ የ Gemini API ቁልፍ ጨምር።',
  resetCache: 'የትርጉም ማከማቻ አጽዳ',
  resetCacheHint: 'ይህ የሁሉም ጽሑፎች የትርጉም ማከማቻ ያጸዳል። የ API ቁልፍህ አይነካም።',
  resetConfirm: 'ይህ ጽሑፍ ዳግም ይጀምር?',
  cancel: 'ሰርዝ',
  emptyHint:
    'በቋንቋህ ጽሑፍ ለመጨመር የመደመር ምልክቱን ነካ። ማንኛውንም ክፍል ነክተህ ቀጥተኛ ትርጉሙን፣ በዐውድ ያለውን ትርጉም እና ምሳሌ ታያለህ።\n\nይህን መተግበሪያ ለመጠቀም በቅንብሮች የ Gemini API ቁልፍ አስገባ። ከሌለህ እንዴት እንደሚገኝ በ Google ፈልግ።',
  passagePlaceholder: 'ጽሑፍ ጻፍ ወይም ለጥፍ',
  save: 'አስቀምጥ',
  enterYourText: 'ጽሑፍህን እዚህ ጻፍ።',
  emptyPassage: 'መጀመሪያ ጽሑፍ ጻፍ።',
  passageError: 'ያ ጽሑፍ አልተነበበም። እንደገና ሞክር።',
  literalMeaning: 'ቀጥተኛ',
  contextualMeaning: 'በዐውድ',
  example: 'በአማርኛ ምሳሌ',
  targetExample: 'በጽሑፉ ቋንቋ ምሳሌ',
  completeTranslation: 'ሙሉ ትርጉም',
} satisfies Strings;
