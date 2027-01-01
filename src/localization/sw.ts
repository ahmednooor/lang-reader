import type { Strings } from './en';

export const sw = {
  appName: 'Lang Reader',
  addText: 'Ongeza maandishi',
  editText: 'Hariri maandishi',
  reset: 'Weka upya',
  settings: 'Mipangilio',
  version: 'Toleo 0.1',
  apiKey: 'Ufunguo wa API wa Gemini',
  apiKeyPlaceholder: 'Bandika ufunguo wako wa API wa Gemini (huhifadhiwa unapobandika)',
  missingApiKey: 'Ongeza ufunguo wa API wa Gemini katika Mipangilio.',
  resetCache: 'Futa akiba ya tafsiri',
  resetCacheHint:
    'Hii itafuta akiba ya tafsiri ya maandishi yote. Ufunguo wako wa API hautaathirika.',
  resetConfirm: 'Uweke upya maandishi haya?',
  cancel: 'Ghairi',
  emptyHint:
    'Gonga aikoni ya kuongeza ili kuweka maandishi katika lugha yako. Gonga sehemu yoyote ili kuona maana halisi, maana katika muktadha, na mfano.\n\nIli kutumia programu hii, weka ufunguo wa API wa Gemini katika Mipangilio. Ikiwa huna, tafuta kwenye Google jinsi ya kuupata.',
  passagePlaceholder: 'Andika au bandika maandishi',
  save: 'Hifadhi',
  enterYourText: 'Weka maandishi yako hapa.',
  emptyPassage: 'Weka maandishi kwanza.',
  passageError: 'Haikuweza kusoma maandishi hayo. Jaribu tena.',
  literalMeaning: 'Halisi',
  contextualMeaning: 'Katika muktadha',
  example: 'Mfano kwa Kiswahili',
  targetExample: 'Mfano katika lugha ya maandishi',
  completeTranslation: 'Tafsiri kamili',
} satisfies Strings;
