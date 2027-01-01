import type { Strings } from './en';

export const id = {
  appName: 'Lang Reader',
  addText: 'Tambah teks',
  editText: 'Ubah teks',
  reset: 'Atur ulang',
  settings: 'Setelan',
  version: 'Versi 0.1',
  apiKey: 'Kunci API Gemini',
  apiKeyPlaceholder: 'Tempel kunci API Gemini Anda (tersimpan saat ditempel)',
  missingApiKey: 'Tambahkan kunci API Gemini di Setelan.',
  resetCache: 'Hapus cache terjemahan',
  resetCacheHint:
    'Ini menghapus cache terjemahan untuk semua teks. Kunci API Anda tidak terpengaruh.',
  resetConfirm: 'Atur ulang teks ini?',
  cancel: 'Batal',
  emptyHint:
    'Ketuk ikon tambah untuk memasukkan teks dalam bahasa Anda. Ketuk bagian mana pun untuk melihat makna harfiah, makna sesuai konteks, dan sebuah contoh.\n\nUntuk memakai aplikasi ini, masukkan kunci API Gemini di Setelan. Jika belum punya, cari di Google cara mendapatkannya.',
  passagePlaceholder: 'Ketik atau tempel teks',
  save: 'Simpan',
  enterYourText: 'Masukkan teks Anda di sini.',
  emptyPassage: 'Masukkan teks terlebih dahulu.',
  passageError: 'Teks itu tidak dapat dibaca. Coba lagi.',
  literalMeaning: 'Harfiah',
  contextualMeaning: 'Kontekstual',
  example: 'Contoh dalam bahasa Indonesia',
  targetExample: 'Contoh dalam bahasa teks',
  completeTranslation: 'Terjemahan lengkap',
} satisfies Strings;
