export const en = {
  appName: 'Lang Reader',
  addText: 'Add text',
  editText: 'Edit text',
  reset: 'Reset',
  settings: 'Settings',
  version: 'Version 0.1',
  apiKey: 'Gemini API key',
  apiKeyPlaceholder: 'Paste your Gemini API key (auto saves on paste)',
  missingApiKey: 'Add a Gemini API key in Settings.',
  resetCache: 'Reset translation cache',
  resetCacheHint:
    "This will clear the translation cache for all passages. This won't affect your API key.",
  resetConfirm: 'Reset this passage?',
  cancel: 'Cancel',
  emptyHint:
    "Click add icon to add a passage from your language. Tap any part of it to know its literal and contextual meanings along with an example.\n\nYou will need to provide a Gemini API key in Settings to use this app. Please search on Google how to get one if you don't have one.",
  passagePlaceholder: 'Type or paste a passage',
  save: 'Save',
  enterYourText: 'Enter your passage here.',
  emptyPassage: 'Enter a passage first.',
  passageError: 'Could not read that passage. Try again.',
  literalMeaning: 'Literal',
  contextualMeaning: 'Contextual',
  example: 'Example in English',
  targetExample: 'Example in the passage language',
  completeTranslation: 'Complete translation',
} as const;

export type Strings = { [K in keyof typeof en]: string };
