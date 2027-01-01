import type { Strings } from './en';

export const bn = {
  appName: 'Lang Reader',
  addText: 'লেখা যোগ করুন',
  editText: 'লেখা সম্পাদনা',
  reset: 'রিসেট',
  settings: 'সেটিংস',
  version: 'সংস্করণ 0.1',
  apiKey: 'Gemini API কী',
  apiKeyPlaceholder: 'আপনার Gemini API কী পেস্ট করুন (পেস্ট করলেই সেভ হয়)',
  missingApiKey: 'সেটিংসে একটি Gemini API কী যোগ করুন।',
  resetCache: 'অনুবাদ ক্যাশে মুছুন',
  resetCacheHint:
    'এতে সব লেখার অনুবাদ ক্যাশে মুছে যাবে। আপনার API কী অপরিবর্তিত থাকবে।',
  resetConfirm: 'এই লেখাটি রিসেট করবেন?',
  cancel: 'বাতিল',
  emptyHint:
    'যোগ চিহ্নে ট্যাপ করে আপনার ভাষার একটি লেখা যোগ করুন। যেকোনো অংশে ট্যাপ করলে তার আক্ষরিক অর্থ, প্রসঙ্গের অর্থ এবং একটি উদাহরণ দেখা যাবে।\n\nএই অ্যাপ ব্যবহার করতে সেটিংসে Gemini API কী দিন। না থাকলে গুগলে খুঁজে নিন কীভাবে পাবেন।',
  passagePlaceholder: 'একটি লেখা লিখুন বা পেস্ট করুন',
  save: 'সেভ',
  enterYourText: 'আপনার লেখা এখানে লিখুন।',
  emptyPassage: 'আগে একটি লেখা লিখুন।',
  passageError: 'এই লেখাটি পড়া যায়নি। আবার চেষ্টা করুন।',
  literalMeaning: 'আক্ষরিক',
  contextualMeaning: 'প্রসঙ্গে',
  example: 'বাংলায় উদাহরণ',
  targetExample: 'লেখার ভাষায় উদাহরণ',
  completeTranslation: 'সম্পূর্ণ অনুবাদ',
} satisfies Strings;
