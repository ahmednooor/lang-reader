import type { Strings } from './en';

export const ja = {
  appName: 'Lang Reader',
  addText: 'テキストを追加',
  editText: 'テキストを編集',
  reset: 'リセット',
  settings: '設定',
  version: 'バージョン 0.1',
  apiKey: 'Gemini API キー',
  apiKeyPlaceholder: 'Gemini API キーを貼り付け（貼り付けると保存されます）',
  missingApiKey: '設定で Gemini API キーを追加してください。',
  resetCache: '翻訳キャッシュを消去',
  resetCacheHint: 'すべての文章の翻訳キャッシュが消去されます。API キーには影響しません。',
  resetConfirm: 'この文章をリセットしますか？',
  cancel: 'キャンセル',
  emptyHint:
    '追加アイコンをタップして、自分の言語の文章を入れてください。どの部分をタップしても、文字どおりの意味、文脈での意味、例が表示されます。\n\nこのアプリを使うには、設定で Gemini API キーを入力してください。まだない場合は、Google で入手方法を検索してください。',
  passagePlaceholder: '文章を入力または貼り付け',
  save: '保存',
  enterYourText: 'ここに文章を入力してください。',
  emptyPassage: '先に文章を入力してください。',
  passageError: 'この文章を読み取れませんでした。もう一度試してください。',
  literalMeaning: '字義',
  contextualMeaning: '文脈',
  example: '日本語の例',
  targetExample: '原文の言語での例',
  completeTranslation: '全文の翻訳',
} satisfies Strings;
