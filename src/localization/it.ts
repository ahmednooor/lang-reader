import type { Strings } from './en';

export const it = {
  appName: 'Lang Reader',
  addText: 'Aggiungi testo',
  editText: 'Modifica testo',
  reset: 'Reimposta',
  settings: 'Impostazioni',
  version: 'Versione 0.1',
  apiKey: 'Chiave API Gemini',
  apiKeyPlaceholder: 'Incolla la chiave API Gemini (si salva quando la incolli)',
  missingApiKey: 'Aggiungi una chiave API Gemini in Impostazioni.',
  resetCache: 'Svuota la cache delle traduzioni',
  resetCacheHint:
    'Questo svuota la cache delle traduzioni di tutti i testi. La tua chiave API non viene toccata.',
  resetConfirm: 'Reimpostare questo testo?',
  cancel: 'Annulla',
  emptyHint:
    "Tocca l'icona di aggiunta per inserire un testo nella tua lingua. Tocca una parte qualsiasi per vederne il significato letterale, il significato nel contesto e un esempio.\n\nPer usare questa app inserisci una chiave API Gemini in Impostazioni. Se non ne hai una, cerca su Google come ottenerla.",
  passagePlaceholder: 'Scrivi o incolla un testo',
  save: 'Salva',
  enterYourText: 'Inserisci qui il tuo testo.',
  emptyPassage: 'Inserisci prima un testo.',
  passageError: 'Impossibile leggere quel testo. Riprova.',
  literalMeaning: 'Letterale',
  contextualMeaning: 'Nel contesto',
  example: 'Esempio in italiano',
  targetExample: 'Esempio nella lingua del testo',
  completeTranslation: 'Traduzione completa',
} satisfies Strings;
