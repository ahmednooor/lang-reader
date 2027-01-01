import type { Strings } from './en';

export const zh = {
  appName: 'Lang Reader',
  addText: '添加文本',
  editText: '编辑文本',
  reset: '重置',
  settings: '设置',
  version: '版本 0.1',
  apiKey: 'Gemini API 密钥',
  apiKeyPlaceholder: '粘贴 Gemini API 密钥（粘贴后自动保存）',
  missingApiKey: '请在设置中添加 Gemini API 密钥。',
  resetCache: '清除翻译缓存',
  resetCacheHint: '这将清除所有文本的翻译缓存。不会影响你的 API 密钥。',
  resetConfirm: '重置这段文本？',
  cancel: '取消',
  emptyHint:
    '点击添加图标，加入你自己语言的一段文字。点按其中任何部分，即可查看字面意思、语境意思和一个例句。\n\n使用此应用需要在设置中提供 Gemini API 密钥。如果还没有，请在 Google 上搜索如何获取。',
  passagePlaceholder: '输入或粘贴一段文字',
  save: '保存',
  enterYourText: '在此输入你的文字。',
  emptyPassage: '请先输入一段文字。',
  passageError: '无法读取这段文字。请再试一次。',
  literalMeaning: '字面',
  contextualMeaning: '语境',
  example: '中文例句',
  targetExample: '原文语言例句',
  completeTranslation: '完整翻译',
} satisfies Strings;
