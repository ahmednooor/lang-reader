import type { Strings } from './en';

export const nb = {
  appName: 'Lang Reader',
  addText: 'Legg til tekst',
  editText: 'Rediger tekst',
  reset: 'Nullstill',
  settings: 'Innstillinger',
  version: 'Versjon 0.1',
  apiKey: 'Gemini API-nøkkel',
  apiKeyPlaceholder: 'Lim inn Gemini API-nøkkelen (lagres når du limer inn)',
  missingApiKey: 'Legg inn en Gemini API-nøkkel i Innstillinger.',
  resetCache: 'Tøm oversettelsesbuffer',
  resetCacheHint:
    'Dette tømmer oversettelsesbufferen for alle tekster. API-nøkkelen blir ikke påvirket.',
  resetConfirm: 'Nullstille denne teksten?',
  cancel: 'Avbryt',
  emptyHint:
    'Trykk på pluss for å legge inn en tekst på språket ditt. Trykk på et ord for å se ordrett betydning, betydning i sammenhengen og et eksempel.\n\nDu må legge inn en Gemini API-nøkkel i Innstillinger for å bruke appen. Søk etter hvordan du får en hvis du ikke har en.',
  passagePlaceholder: 'Skriv eller lim inn en tekst',
  save: 'Lagre',
  enterYourText: 'Skriv inn teksten her.',
  emptyPassage: 'Skriv inn en tekst først.',
  passageError: 'Kunne ikke lese teksten. Prøv igjen.',
  literalMeaning: 'Ordrett',
  contextualMeaning: 'I sammenhengen',
  example: 'Eksempel på norsk',
  targetExample: 'Eksempel på tekstens språk',
  completeTranslation: 'Full oversettelse',
} satisfies Strings;
