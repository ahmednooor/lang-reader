import type { Strings } from './en';

export const ta = {
  appName: 'Lang Reader',
  addText: 'உரையைச் சேர்',
  editText: 'உரையைத் திருத்து',
  reset: 'மீட்டமை',
  settings: 'அமைப்புகள்',
  version: 'பதிப்பு 0.1',
  apiKey: 'Gemini API விசை',
  apiKeyPlaceholder: 'Gemini API விசையை ஒட்டவும் (ஒட்டினால் சேமிக்கப்படும்)',
  missingApiKey: 'அமைப்புகளில் Gemini API விசையைச் சேர்க்கவும்.',
  resetCache: 'மொழிபெயர்ப்பு தேக்ககத்தை அழி',
  resetCacheHint:
    'இது எல்லா உரைகளின் மொழிபெயர்ப்பு தேக்ககத்தையும் அழிக்கும். உங்கள் API விசை மாறாது.',
  resetConfirm: 'இந்த உரையை மீட்டமைக்கவா?',
  cancel: 'வேண்டாம்',
  emptyHint:
    'உங்கள் மொழியில் ஒரு உரையைச் சேர்க்க கூட்டல் குறியைத் தட்டவும். எந்தப் பகுதியையும் தட்டினால் அதன் நேரடிப் பொருள், சூழல் பொருள், ஒரு எடுத்துக்காட்டு தெரியும்.\n\nஇந்த செயலியைப் பயன்படுத்த அமைப்புகளில் Gemini API விசையைச் சேர்க்கவும். இல்லையென்றால் அதை எப்படிப் பெறுவது என்று Google-ல் தேடவும்.',
  passagePlaceholder: 'ஒரு உரையை எழுதவும் அல்லது ஒட்டவும்',
  save: 'சேமி',
  enterYourText: 'உங்கள் உரையை இங்கே எழுதவும்.',
  emptyPassage: 'முதலில் ஒரு உரையை எழுதவும்.',
  passageError: 'அந்த உரையைப் படிக்க முடியவில்லை. மீண்டும் முயலவும்.',
  literalMeaning: 'நேரடிப் பொருள்',
  contextualMeaning: 'சூழலில்',
  example: 'தமிழில் எடுத்துக்காட்டு',
  targetExample: 'உரையின் மொழியில் எடுத்துக்காட்டு',
  completeTranslation: 'முழு மொழிபெயர்ப்பு',
} satisfies Strings;
