import type { Strings } from './en';

export const hi = {
  appName: 'Lang Reader',
  addText: 'पाठ जोड़ें',
  editText: 'पाठ संपादित करें',
  reset: 'रीसेट',
  settings: 'सेटिंग्स',
  version: 'संस्करण 0.1',
  apiKey: 'Gemini API कुंजी',
  apiKeyPlaceholder: 'अपनी Gemini API कुंजी चिपकाएँ (चिपकाने पर अपने आप सहेजी जाती है)',
  missingApiKey: 'सेटिंग्स में Gemini API कुंजी जोड़ें।',
  resetCache: 'अनुवाद कैश साफ़ करें',
  resetCacheHint:
    'इससे सभी अनुच्छेदों का अनुवाद कैश साफ़ हो जाएगा। आपकी API कुंजी पर असर नहीं पड़ेगा।',
  resetConfirm: 'यह अनुच्छेद रीसेट करें?',
  cancel: 'रद्द करें',
  emptyHint:
    'जोड़ने के चिह्न पर टैप करके अपनी भाषा का अनुच्छेद जोड़ें। किसी भी हिस्से पर टैप करें तो उसका शाब्दिक अर्थ, प्रसंग के अनुसार अर्थ और एक उदाहरण दिखेगा।\n\nइस ऐप का उपयोग करने के लिए सेटिंग्स में Gemini API कुंजी जोड़ें। अगर आपके पास नहीं है, तो Google पर खोजें कि वह कैसे मिलती है।',
  passagePlaceholder: 'अनुच्छेद लिखें या चिपकाएँ',
  save: 'सहेजें',
  enterYourText: 'अपना अनुच्छेद यहाँ लिखें।',
  emptyPassage: 'पहले एक अनुच्छेद लिखें।',
  passageError: 'यह अनुच्छेद नहीं पढ़ा जा सका। फिर कोशिश करें।',
  literalMeaning: 'शाब्दिक',
  contextualMeaning: 'प्रसंग में',
  example: 'हिन्दी में उदाहरण',
  targetExample: 'अनुच्छेद की भाषा में उदाहरण',
  completeTranslation: 'पूरा अनुवाद',
} satisfies Strings;
