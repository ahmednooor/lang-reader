import { File, Paths } from 'expo-file-system';
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { am } from './am';
import { ar } from './ar';
import { bn } from './bn';
import { de } from './de';
import { en, type Strings } from './en';
import { es } from './es';
import { fa } from './fa';
import { fil } from './fil';
import { fr } from './fr';
import { ha } from './ha';
import { hi } from './hi';
import { id } from './id';
import { it } from './it';
import { ja } from './ja';
import { ko } from './ko';
import { nb } from './nb';
import { pt } from './pt';
import { ru } from './ru';
import { sw } from './sw';
import { ta } from './ta';
import { th } from './th';
import { tr } from './tr';
import { ur } from './ur';
import { vi } from './vi';
import { zh } from './zh';

export const hostLocales = [
  { id: 'en', label: 'English', rtl: false },
  { id: 'nb', label: 'Norsk bokmål', rtl: false },
  { id: 'ur', label: 'اردو', rtl: true },
  { id: 'zh', label: '中文', rtl: false },
  { id: 'hi', label: 'हिन्दी', rtl: false },
  { id: 'es', label: 'Español', rtl: false },
  { id: 'ar', label: 'العربية', rtl: true },
  { id: 'fr', label: 'Français', rtl: false },
  { id: 'bn', label: 'বাংলা', rtl: false },
  { id: 'pt', label: 'Português', rtl: false },
  { id: 'id', label: 'Bahasa Indonesia', rtl: false },
  { id: 'ru', label: 'Русский', rtl: false },
  { id: 'de', label: 'Deutsch', rtl: false },
  { id: 'ja', label: '日本語', rtl: false },
  { id: 'vi', label: 'Tiếng Việt', rtl: false },
  { id: 'sw', label: 'Kiswahili', rtl: false },
  { id: 'ha', label: 'Hausa', rtl: false },
  { id: 'tr', label: 'Türkçe', rtl: false },
  { id: 'fil', label: 'Filipino', rtl: false },
  { id: 'ta', label: 'தமிழ்', rtl: false },
  { id: 'fa', label: 'فارسی', rtl: true },
  { id: 'ko', label: '한국어', rtl: false },
  { id: 'am', label: 'አማርኛ', rtl: false },
  { id: 'th', label: 'ไทย', rtl: false },
  { id: 'it', label: 'Italiano', rtl: false },
] as const;

export type HostLocale = (typeof hostLocales)[number]['id'];

const catalogs: Record<HostLocale, Strings> = {
  en,
  nb,
  ur,
  zh,
  hi,
  es,
  ar,
  fr,
  bn,
  pt,
  id,
  ru,
  de,
  ja,
  vi,
  sw,
  ha,
  tr,
  fil,
  ta,
  fa,
  ko,
  am,
  th,
  it,
};

for (const locale of hostLocales) {
  const missing = Object.keys(en).filter((key) => !(key in catalogs[locale.id]));
  if (missing.length > 0) {
    throw new Error(`locale ${locale.id} is missing ${missing.join(', ')}`);
  }
}

const hostLanguageNames: Record<HostLocale, string> = {
  en: 'English',
  nb: 'Norwegian Bokmål',
  ur: 'Urdu',
  zh: 'Mandarin Chinese',
  hi: 'Hindi',
  es: 'Spanish',
  ar: 'Arabic',
  fr: 'French',
  bn: 'Bengali',
  pt: 'Portuguese',
  id: 'Indonesian',
  ru: 'Russian',
  de: 'German',
  ja: 'Japanese',
  vi: 'Vietnamese',
  sw: 'Swahili',
  ha: 'Hausa',
  tr: 'Turkish',
  fil: 'Filipino',
  ta: 'Tamil',
  fa: 'Persian',
  ko: 'Korean',
  am: 'Amharic',
  th: 'Thai',
  it: 'Italian',
};

const hostLocaleIds = new Set<string>(hostLocales.map((item) => item.id));

const localeName = 'host-locale';
let current: HostLocale = 'en';
let hydrated = false;
const listeners = new Set<() => void>();

function isHostLocale(value: string | null | undefined): value is HostLocale {
  return typeof value === 'string' && hostLocaleIds.has(value);
}

function readLocale(): HostLocale | null {
  try {
    const raw =
      Platform.OS === 'web'
        ? typeof localStorage === 'undefined'
          ? null
          : localStorage.getItem(localeName)
        : (() => {
            const file = new File(Paths.document, localeName);
            return file.exists ? file.textSync() : null;
          })();
    return isHostLocale(raw) ? raw : null;
  } catch {
    return null;
  }
}

function writeLocale(locale: HostLocale) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(localeName, locale);
    return;
  }
  const file = new File(Paths.document, localeName);
  if (!file.exists) file.create();
  file.writeSync(locale);
}

export function getHostLocale(): HostLocale {
  if (!hydrated) {
    hydrated = true;
    current = readLocale() ?? 'en';
  }
  return current;
}

function serverLocale(): HostLocale {
  return 'en';
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

export function setHostLocale(locale: HostLocale) {
  hydrated = true;
  if (current === locale) return;
  current = locale;
  try {
    writeLocale(locale);
  } catch {
    // The choice still applies for this session.
  }
  listeners.forEach((listener) => listener());
}

export function hostLanguageName(locale: HostLocale = getHostLocale()) {
  return hostLanguageNames[locale];
}

export function useHostLocale(): HostLocale {
  return useSyncExternalStore(subscribe, getHostLocale, serverLocale);
}

export function useStrings(): Strings {
  return catalogs[useHostLocale()];
}
