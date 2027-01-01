import type { Strings } from './en';

export const es = {
  appName: 'Lang Reader',
  addText: 'Añadir texto',
  editText: 'Editar texto',
  reset: 'Restablecer',
  settings: 'Ajustes',
  version: 'Versión 0.1',
  apiKey: 'Clave de API de Gemini',
  apiKeyPlaceholder: 'Pega tu clave de API de Gemini (se guarda al pegarla)',
  missingApiKey: 'Añade una clave de API de Gemini en Ajustes.',
  resetCache: 'Borrar caché de traducciones',
  resetCacheHint:
    'Esto borrará la caché de traducciones de todos los textos. No afectará a tu clave de API.',
  resetConfirm: '¿Restablecer este texto?',
  cancel: 'Cancelar',
  emptyHint:
    'Pulsa el icono de añadir para incluir un texto en tu idioma. Toca cualquier parte para ver su significado literal, su significado en contexto y un ejemplo.\n\nPara usar esta aplicación tienes que indicar una clave de API de Gemini en Ajustes. Si no tienes una, busca en Google cómo conseguirla.',
  passagePlaceholder: 'Escribe o pega un texto',
  save: 'Guardar',
  enterYourText: 'Escribe aquí tu texto.',
  emptyPassage: 'Escribe un texto primero.',
  passageError: 'No se pudo leer ese texto. Inténtalo de nuevo.',
  literalMeaning: 'Literal',
  contextualMeaning: 'En contexto',
  example: 'Ejemplo en español',
  targetExample: 'Ejemplo en el idioma del texto',
  completeTranslation: 'Traducción completa',
} satisfies Strings;
