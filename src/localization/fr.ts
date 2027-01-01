import type { Strings } from './en';

export const fr = {
  appName: 'Lang Reader',
  addText: 'Ajouter un texte',
  editText: 'Modifier le texte',
  reset: 'Réinitialiser',
  settings: 'Réglages',
  version: 'Version 0.1',
  apiKey: 'Clé API Gemini',
  apiKeyPlaceholder: 'Collez votre clé API Gemini (enregistrée au collage)',
  missingApiKey: 'Ajoutez une clé API Gemini dans Réglages.',
  resetCache: 'Effacer le cache des traductions',
  resetCacheHint:
    "Cela efface le cache des traductions de tous les textes. Votre clé API n'est pas affectée.",
  resetConfirm: 'Réinitialiser ce texte ?',
  cancel: 'Annuler',
  emptyHint:
    "Appuyez sur l'icône d'ajout pour saisir un texte dans votre langue. Touchez n'importe quelle partie pour voir son sens littéral, son sens en contexte et un exemple.\n\nPour utiliser cette application, indiquez une clé API Gemini dans Réglages. Si vous n'en avez pas, cherchez sur Google comment en obtenir une.",
  passagePlaceholder: 'Saisissez ou collez un texte',
  save: 'Enregistrer',
  enterYourText: 'Saisissez votre texte ici.',
  emptyPassage: "Saisissez d'abord un texte.",
  passageError: 'Impossible de lire ce texte. Réessayez.',
  literalMeaning: 'Littéral',
  contextualMeaning: 'En contexte',
  example: 'Exemple en français',
  targetExample: 'Exemple dans la langue du texte',
  completeTranslation: 'Traduction complète',
} satisfies Strings;
