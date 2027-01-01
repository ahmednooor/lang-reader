import type { Strings } from './en';

export const th = {
  appName: 'Lang Reader',
  addText: 'เพิ่มข้อความ',
  editText: 'แก้ไขข้อความ',
  reset: 'รีเซ็ต',
  settings: 'การตั้งค่า',
  version: 'เวอร์ชัน 0.1',
  apiKey: 'คีย์ API ของ Gemini',
  apiKeyPlaceholder: 'วางคีย์ API ของ Gemini (บันทึกอัตโนมัติเมื่อวาง)',
  missingApiKey: 'เพิ่มคีย์ API ของ Gemini ในการตั้งค่า',
  resetCache: 'ล้างแคชคำแปล',
  resetCacheHint:
    'การทำนี้จะล้างแคชคำแปลของทุกข้อความ คีย์ API ของคุณจะไม่ได้รับผลกระทบ',
  resetConfirm: 'รีเซ็ตข้อความนี้หรือไม่',
  cancel: 'ยกเลิก',
  emptyHint:
    'แตะไอคอนเพิ่มเพื่อใส่ข้อความในภาษาของคุณ แตะส่วนใดก็ได้เพื่อดูความหมายตามตัว ความหมายตามบริบท และตัวอย่าง\n\nหากต้องการใช้แอปนี้ ให้ใส่คีย์ API ของ Gemini ในการตั้งค่า หากยังไม่มี ให้ค้นใน Google ว่าจะขอได้อย่างไร',
  passagePlaceholder: 'พิมพ์หรือวางข้อความ',
  save: 'บันทึก',
  enterYourText: 'ใส่ข้อความของคุณที่นี่',
  emptyPassage: 'ใส่ข้อความก่อน',
  passageError: 'อ่านข้อความนั้นไม่ได้ ลองอีกครั้ง',
  literalMeaning: 'ตามตัว',
  contextualMeaning: 'ตามบริบท',
  example: 'ตัวอย่างภาษาไทย',
  targetExample: 'ตัวอย่างในภาษาของข้อความ',
  completeTranslation: 'คำแปลทั้งหมด',
} satisfies Strings;
