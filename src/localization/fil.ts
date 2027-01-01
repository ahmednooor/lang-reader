import type { Strings } from './en';

export const fil = {
  appName: 'Lang Reader',
  addText: 'Magdagdag ng teksto',
  editText: 'I-edit ang teksto',
  reset: 'I-reset',
  settings: 'Mga setting',
  version: 'Bersyon 0.1',
  apiKey: 'Gemini API key',
  apiKeyPlaceholder: 'I-paste ang Gemini API key (awtomatikong nase-save kapag ni-paste)',
  missingApiKey: 'Magdagdag ng Gemini API key sa Mga setting.',
  resetCache: 'Burahin ang cache ng salin',
  resetCacheHint:
    'Mabubura nito ang cache ng salin ng lahat ng teksto. Hindi maaapektuhan ang API key mo.',
  resetConfirm: 'I-reset ang tekstong ito?',
  cancel: 'Kanselahin',
  emptyHint:
    'I-tap ang icon ng pagdagdag para maglagay ng teksto sa wika mo. I-tap ang anumang bahagi para makita ang literal na kahulugan, ang kahulugan sa konteksto, at isang halimbawa.\n\nPara magamit ang app na ito, maglagay ng Gemini API key sa Mga setting. Kung wala ka pa, hanapin sa Google kung paano kumuha.',
  passagePlaceholder: 'Mag-type o mag-paste ng teksto',
  save: 'I-save',
  enterYourText: 'Ilagay dito ang teksto mo.',
  emptyPassage: 'Maglagay muna ng teksto.',
  passageError: 'Hindi mabasa ang tekstong iyon. Subukan ulit.',
  literalMeaning: 'Literal',
  contextualMeaning: 'Sa konteksto',
  example: 'Halimbawa sa Filipino',
  targetExample: 'Halimbawa sa wika ng teksto',
  completeTranslation: 'Buong salin',
} satisfies Strings;
