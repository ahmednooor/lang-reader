import { File, Paths } from 'expo-file-system';
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { en, type Strings } from './en';
import { nb } from './nb';
import { ur } from './ur';

export const hostLocales = [
  { id: 'en', label: 'English' },
  { id: 'nb', label: 'Norsk bokmål' },
  { id: 'ur', label: 'اردو' },
] as const;

export type HostLocale = (typeof hostLocales)[number]['id'];

const catalogs: Record<HostLocale, Strings> = { en, nb, ur };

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
};

const localeName = 'host-locale';
let current: HostLocale = 'en';
let hydrated = false;
const listeners = new Set<() => void>();

function isHostLocale(value: string | null | undefined): value is HostLocale {
  return value === 'en' || value === 'nb' || value === 'ur';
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
