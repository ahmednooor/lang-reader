import type { Strings } from './en';

export const ko = {
  appName: 'Lang Reader',
  addText: '텍스트 추가',
  editText: '텍스트 편집',
  reset: '재설정',
  settings: '설정',
  version: '버전 0.1',
  apiKey: 'Gemini API 키',
  apiKeyPlaceholder: 'Gemini API 키를 붙여 넣으세요 (붙여 넣으면 자동 저장)',
  missingApiKey: '설정에서 Gemini API 키를 추가하세요.',
  resetCache: '번역 캐시 지우기',
  resetCacheHint: '모든 글의 번역 캐시가 지워집니다. API 키에는 영향이 없습니다.',
  resetConfirm: '이 글을 재설정할까요?',
  cancel: '취소',
  emptyHint:
    '추가 아이콘을 눌러 자기 언어의 글을 넣으세요. 어느 부분이든 누르면 글자 그대로의 뜻, 문맥 속 뜻, 예문을 볼 수 있습니다.\n\n이 앱을 쓰려면 설정에서 Gemini API 키를 입력하세요. 없으면 Google에서 받는 방법을 검색하세요.',
  passagePlaceholder: '글을 입력하거나 붙여 넣으세요',
  save: '저장',
  enterYourText: '여기에 글을 입력하세요.',
  emptyPassage: '먼저 글을 입력하세요.',
  passageError: '그 글을 읽지 못했습니다. 다시 시도하세요.',
  literalMeaning: '글자 그대로',
  contextualMeaning: '문맥',
  example: '한국어 예문',
  targetExample: '글의 언어로 된 예문',
  completeTranslation: '전체 번역',
} satisfies Strings;
