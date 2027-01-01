import type { Strings } from './en';

export const vi = {
  appName: 'Lang Reader',
  addText: 'Thêm văn bản',
  editText: 'Sửa văn bản',
  reset: 'Đặt lại',
  settings: 'Cài đặt',
  version: 'Phiên bản 0.1',
  apiKey: 'Khóa API Gemini',
  apiKeyPlaceholder: 'Dán khóa API Gemini của bạn (tự lưu khi dán)',
  missingApiKey: 'Hãy thêm khóa API Gemini trong Cài đặt.',
  resetCache: 'Xóa bộ nhớ đệm bản dịch',
  resetCacheHint:
    'Thao tác này xóa bộ nhớ đệm bản dịch của mọi văn bản. Khóa API của bạn không bị ảnh hưởng.',
  resetConfirm: 'Đặt lại văn bản này?',
  cancel: 'Hủy',
  emptyHint:
    'Nhấn biểu tượng thêm để đưa vào một đoạn văn bằng ngôn ngữ của bạn. Nhấn vào bất kỳ phần nào để xem nghĩa đen, nghĩa trong ngữ cảnh và một ví dụ.\n\nĐể dùng ứng dụng này, hãy nhập khóa API Gemini trong Cài đặt. Nếu chưa có, hãy tìm trên Google cách lấy khóa.',
  passagePlaceholder: 'Nhập hoặc dán một đoạn văn',
  save: 'Lưu',
  enterYourText: 'Nhập đoạn văn của bạn tại đây.',
  emptyPassage: 'Hãy nhập một đoạn văn trước.',
  passageError: 'Không đọc được đoạn văn đó. Hãy thử lại.',
  literalMeaning: 'Nghĩa đen',
  contextualMeaning: 'Trong ngữ cảnh',
  example: 'Ví dụ bằng tiếng Việt',
  targetExample: 'Ví dụ bằng ngôn ngữ của đoạn văn',
  completeTranslation: 'Bản dịch đầy đủ',
} satisfies Strings;
