import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';
import { File, Paths } from 'expo-file-system';
import { vars } from 'nativewind';
import { useSyncExternalStore } from 'react';
import { Appearance, Platform } from 'react-native';

import { appConfig } from '@/config/app';

// Native borderRadius ignores rem. 0.625rem at 16px is 10px.
const radius = '10px';

const palette = {
  light: {
    background: '0 0% 100%',
    foreground: '0 0% 3.9%',
    card: '0 0% 100%',
    cardForeground: '0 0% 3.9%',
    popover: '0 0% 100%',
    popoverForeground: '0 0% 3.9%',
    primary: '0 0% 9%',
    primaryForeground: '0 0% 98%',
    secondary: '0 0% 96.1%',
    secondaryForeground: '0 0% 9%',
    muted: '0 0% 96.1%',
    mutedForeground: '0 0% 45.1%',
    accent: '0 0% 96.1%',
    accentForeground: '0 0% 9%',
    destructive: '0 84.2% 60.2%',
    border: '0 0% 89.8%',
    input: '0 0% 89.8%',
    ring: '0 0% 63%',
    highlight: '48 70% 86%',
  },
  dark: {
    background: '0 0% 3.9%',
    foreground: '0 0% 98%',
    card: '0 0% 3.9%',
    cardForeground: '0 0% 98%',
    popover: '0 0% 3.9%',
    popoverForeground: '0 0% 98%',
    primary: '0 0% 98%',
    primaryForeground: '0 0% 9%',
    secondary: '0 0% 14.9%',
    secondaryForeground: '0 0% 98%',
    muted: '0 0% 14.9%',
    mutedForeground: '0 0% 63.9%',
    accent: '0 0% 14.9%',
    accentForeground: '0 0% 98%',
    destructive: '0 70.9% 59.4%',
    border: '0 0% 14.9%',
    input: '0 0% 14.9%',
    ring: '0 0% 45%',
    highlight: '46 28% 30%',
  },
} as const;

function hsl(channel: string) {
  return `hsl(${channel})`;
}

function cssVars(scheme: keyof typeof palette) {
  const tokens = palette[scheme];
  return vars({
    '--background': tokens.background,
    '--foreground': tokens.foreground,
    '--card': tokens.card,
    '--card-foreground': tokens.cardForeground,
    '--popover': tokens.popover,
    '--popover-foreground': tokens.popoverForeground,
    '--primary': tokens.primary,
    '--primary-foreground': tokens.primaryForeground,
    '--secondary': tokens.secondary,
    '--secondary-foreground': tokens.secondaryForeground,
    '--muted': tokens.muted,
    '--muted-foreground': tokens.mutedForeground,
    '--accent': tokens.accent,
    '--accent-foreground': tokens.accentForeground,
    '--destructive': tokens.destructive,
    '--border': tokens.border,
    '--input': tokens.input,
    '--ring': tokens.ring,
    '--highlight': tokens.highlight,
    '--radius': radius,
  });
}

export const typography = {
  icon: 22,
} as const;

export const spacing = {
  rem: 16,
} as const;

export const controls = {
  radiusFull: 9999,
  minHeight: 44,
  icon: 44,
  paddingX: 20,
  paddingY: 20,
} as const;

function subscribeToScheme(onChange: () => void) {
  if (Platform.OS === 'web' && typeof window.matchMedia === 'function') {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

function schemeSnapshot(): keyof typeof palette {
  if (Platform.OS === 'web' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
}

function serverScheme(): keyof typeof palette {
  return 'light';
}

export type ThemePreference = 'system' | 'light' | 'dark';

const themeName = 'color-scheme';
let preference: ThemePreference = 'system';
let themeHydrated = false;
const themeListeners = new Set<() => void>();

function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

function readPreference(): ThemePreference | null {
  try {
    const raw =
      Platform.OS === 'web'
        ? typeof localStorage === 'undefined'
          ? null
          : localStorage.getItem(themeName)
        : (() => {
            const file = new File(Paths.document, themeName);
            return file.exists ? file.textSync() : null;
          })();
    return isThemePreference(raw) ? raw : null;
  } catch {
    return null;
  }
}

function writePreference(value: ThemePreference) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(themeName, value);
    return;
  }
  const file = new File(Paths.document, themeName);
  if (!file.exists) file.create();
  file.writeSync(value);
}

export function getThemePreference(): ThemePreference {
  return preference;
}

export function hydrateThemePreference() {
  if (themeHydrated) return;
  themeHydrated = true;
  const stored = readPreference();
  if (!stored || stored === preference) return;
  preference = stored;
  themeListeners.forEach((listener) => listener());
}

function serverThemePreference(): ThemePreference {
  return 'system';
}

function subscribeTheme(onChange: () => void) {
  themeListeners.add(onChange);
  return () => {
    themeListeners.delete(onChange);
  };
}

export function setThemePreference(next: ThemePreference) {
  themeHydrated = true;
  if (preference === next) return;
  preference = next;
  try {
    writePreference(next);
  } catch {
    // The choice still applies for this session.
  }
  themeListeners.forEach((listener) => listener());
}

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(
    subscribeTheme,
    getThemePreference,
    serverThemePreference,
  );
}

function resolvedScheme(): keyof typeof palette {
  const choice = getThemePreference();
  if (choice === 'light' || choice === 'dark') return choice;
  return schemeSnapshot();
}

function subscribeResolved(onChange: () => void) {
  const unsubscribeTheme = subscribeTheme(onChange);
  const unsubscribeSystem = subscribeToScheme(onChange);
  return () => {
    unsubscribeTheme();
    unsubscribeSystem();
  };
}

export function useScheme(): keyof typeof palette {
  return useSyncExternalStore(subscribeResolved, resolvedScheme, serverScheme);
}

export function colorsFor(scheme: keyof typeof palette) {
  const tokens = palette[scheme];
  return {
    background: hsl(tokens.background),
    foreground: hsl(tokens.foreground),
    primary: hsl(tokens.primary),
    primaryForeground: hsl(tokens.primaryForeground),
    secondary: hsl(tokens.secondary),
    secondaryForeground: hsl(tokens.secondaryForeground),
    border: hsl(tokens.border),
    popover: hsl(tokens.popover),
    mutedForeground: hsl(tokens.mutedForeground),
  };
}

const face = (fontFamily: string) => ({
  fontFamily,
  fontWeight: 'normal' as const,
});

function navigationTheme(scheme: keyof typeof palette): Theme {
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const tokens = palette[scheme];

  return {
    ...base,
    colors: {
      background: hsl(tokens.background),
      border: hsl(tokens.border),
      card: hsl(tokens.card),
      notification: hsl(tokens.destructive),
      primary: hsl(tokens.primary),
      text: hsl(tokens.foreground),
    },
    fonts: {
      regular: face(appConfig.fonts.sans),
      medium: face(appConfig.fonts.medium),
      bold: face(appConfig.fonts.bold),
      heavy: face(appConfig.fonts.bold),
    },
  };
}

export const themes = {
  light: cssVars('light'),
  dark: cssVars('dark'),
};

export const NAV_THEME: Record<keyof typeof palette, Theme> = {
  light: navigationTheme('light'),
  dark: navigationTheme('dark'),
};
