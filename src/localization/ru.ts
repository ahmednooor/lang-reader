import type { Strings } from './en';

export const ru = {
  appName: 'Lang Reader',
  addText: 'Добавить текст',
  editText: 'Изменить текст',
  reset: 'Сбросить',
  settings: 'Настройки',
  version: 'Версия 0.1',
  apiKey: 'Ключ API Gemini',
  apiKeyPlaceholder: 'Вставьте ключ API Gemini (сохраняется при вставке)',
  missingApiKey: 'Добавьте ключ API Gemini в настройках.',
  resetCache: 'Очистить кэш переводов',
  resetCacheHint:
    'Это очистит кэш переводов для всех текстов. Ваш ключ API не изменится.',
  resetConfirm: 'Сбросить этот текст?',
  cancel: 'Отмена',
  emptyHint:
    'Нажмите значок добавления, чтобы вставить текст на вашем языке. Нажмите на любую часть, чтобы увидеть буквальное значение, значение в контексте и пример.\n\nЧтобы пользоваться приложением, укажите ключ API Gemini в настройках. Если его нет, найдите в Google, как его получить.',
  passagePlaceholder: 'Введите или вставьте текст',
  save: 'Сохранить',
  enterYourText: 'Введите текст здесь.',
  emptyPassage: 'Сначала введите текст.',
  passageError: 'Не удалось прочитать этот текст. Попробуйте ещё раз.',
  literalMeaning: 'Буквально',
  contextualMeaning: 'В контексте',
  example: 'Пример на русском',
  targetExample: 'Пример на языке текста',
  completeTranslation: 'Полный перевод',
} satisfies Strings;
