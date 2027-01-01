import type { Strings } from './en';

export const de = {
  appName: 'Lang Reader',
  addText: 'Text hinzufügen',
  editText: 'Text bearbeiten',
  reset: 'Zurücksetzen',
  settings: 'Einstellungen',
  version: 'Version 0.1',
  apiKey: 'Gemini-API-Schlüssel',
  apiKeyPlaceholder: 'Gemini-API-Schlüssel einfügen (wird beim Einfügen gespeichert)',
  missingApiKey: 'Füge in den Einstellungen einen Gemini-API-Schlüssel hinzu.',
  resetCache: 'Übersetzungscache leeren',
  resetCacheHint:
    'Damit wird der Übersetzungscache aller Texte gelöscht. Dein API-Schlüssel bleibt erhalten.',
  resetConfirm: 'Diesen Text zurücksetzen?',
  cancel: 'Abbrechen',
  emptyHint:
    'Tippe auf das Plus, um einen Text in deiner Sprache einzufügen. Tippe auf eine beliebige Stelle, um die wörtliche Bedeutung, die Bedeutung im Zusammenhang und ein Beispiel zu sehen.\n\nFür diese App brauchst du in den Einstellungen einen Gemini-API-Schlüssel. Wenn du keinen hast, suche bei Google, wie du einen bekommst.',
  passagePlaceholder: 'Text eingeben oder einfügen',
  save: 'Speichern',
  enterYourText: 'Gib deinen Text hier ein.',
  emptyPassage: 'Gib zuerst einen Text ein.',
  passageError: 'Dieser Text konnte nicht gelesen werden. Versuch es noch einmal.',
  literalMeaning: 'Wörtlich',
  contextualMeaning: 'Im Zusammenhang',
  example: 'Beispiel auf Deutsch',
  targetExample: 'Beispiel in der Sprache des Textes',
  completeTranslation: 'Vollständige Übersetzung',
} satisfies Strings;
