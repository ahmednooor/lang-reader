import type { Strings } from './en';

export const tr = {
  appName: 'Lang Reader',
  addText: 'Metin ekle',
  editText: 'Metni düzenle',
  reset: 'Sıfırla',
  settings: 'Ayarlar',
  version: 'Sürüm 0.1',
  apiKey: 'Gemini API anahtarı',
  apiKeyPlaceholder: 'Gemini API anahtarını yapıştır (yapıştırınca kaydedilir)',
  missingApiKey: "Ayarlar'a bir Gemini API anahtarı ekle.",
  resetCache: 'Çeviri önbelleğini temizle',
  resetCacheHint:
    'Bu, tüm metinlerin çeviri önbelleğini temizler. API anahtarın etkilenmez.',
  resetConfirm: 'Bu metin sıfırlansın mı?',
  cancel: 'İptal',
  emptyHint:
    'Kendi dilinden bir metin eklemek için ekle simgesine dokun. Herhangi bir yerine dokununca sözlük anlamını, bağlamdaki anlamını ve bir örneği görürsün.\n\nBu uygulamayı kullanmak için Ayarlar\'a bir Gemini API anahtarı ekle. Yoksa nasıl alınacağını Google\'da ara.',
  passagePlaceholder: 'Bir metin yaz veya yapıştır',
  save: 'Kaydet',
  enterYourText: 'Metnini buraya yaz.',
  emptyPassage: 'Önce bir metin yaz.',
  passageError: 'Bu metin okunamadı. Yeniden dene.',
  literalMeaning: 'Sözlük anlamı',
  contextualMeaning: 'Bağlamda',
  example: 'Türkçe örnek',
  targetExample: 'Metnin dilinde örnek',
  completeTranslation: 'Tam çeviri',
} satisfies Strings;
