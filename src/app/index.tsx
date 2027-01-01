import { useEffect, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { appConfig } from '@/config/app';
import { processPassage, type Reading } from '@/lib/gemini';
import { colorsFor, themes, useScheme } from '@/lib/theme';
import { useHostLocale } from '@/localization';
import { Home } from '@/screens/home';
import { SavedPassages } from '@/screens/saved-passages';
import { PassageSheet } from '@/sheets/passage-sheet';
import { SettingsSheet } from '@/sheets/settings-sheet';

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const locale = useHostLocale();
  const [reading, setReading] = useState<Reading | null>(
    appConfig.initialPassage
      ? {
          passage: appConfig.initialPassage,
          language: '',
          direction: 'ltr',
          translation: '',
          tokens: [],
        }
      : null,
  );
  const [cacheOpen, setCacheOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selection, setSelection] = useState<number | null>(null);
  const closers = useRef(new Map<number, () => void>());
  const appliedLocale = useRef(locale);
  const closeWord = () => {
    setSelection((current) => {
      if (current !== null) closers.current.get(current)?.();
      return null;
    });
  };
  const openWord = (index: number) => {
    // On web the open card already closes when the next word is clicked.
    // Closing it here moves focus back to the old word and dismisses the new card.
    if (Platform.OS !== 'web') {
      closers.current.forEach((close, other) => {
        if (other !== index) close();
      });
    }
    setSelection(index);
  };

  useEffect(() => {
    if (appliedLocale.current === locale) return;
    appliedLocale.current = locale;
    closeWord();
    const passage = reading?.tokens.length ? reading.passage : '';
    if (!passage) return;
    let cancelled = false;
    processPassage(passage)
      .then((next) => {
        if (!cancelled) setReading(next);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [locale, reading]);

  return (
    <View
      className={`flex-1 w-full max-w-2xl mx-auto`}
      style={[
        themes[scheme],
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <View className="w-full max-w-2xl flex-1 self-center px-4">
        {cacheOpen ? (
          <SavedPassages
            onBack={() => setCacheOpen(false)}
            onOpen={(entry) => {
              closeWord();
              setSheetOpen(false);
              setSettingsOpen(false);
              setReading({
                passage: entry.passage,
                language: entry.language,
                direction: entry.direction,
                translation: entry.translation,
                tokens: entry.tokens,
              });
              setCacheOpen(false);
            }}
          />
        ) : (
          <Home
            reading={reading}
            topInset={insets.top}
            selection={selection}
            closers={closers.current}
            onOpenWord={openWord}
            onCloseWord={closeWord}
            onCloseToken={(closed) => {
              setSelection((current) => (current === closed ? null : current));
            }}
            onReset={() => {
              closeWord();
              setSheetOpen(false);
              setSettingsOpen(false);
              setReading(null);
            }}
            onOpenSaved={() => {
              closeWord();
              setSheetOpen(false);
              setSettingsOpen(false);
              setCacheOpen(true);
            }}
            onOpenPassage={() => {
              closeWord();
              setSettingsOpen(false);
              setSheetOpen(true);
            }}
            onOpenSettings={() => {
              closeWord();
              setSheetOpen(false);
              setSettingsOpen(true);
            }}
          />
        )}
      </View>

      <PassageSheet
        isPresented={sheetOpen}
        passage={reading?.passage ?? ''}
        onDismiss={() => setSheetOpen(false)}
        onSave={(next) => {
          setReading(next);
          closeWord();
          setSheetOpen(false);
        }}
      />
      <SettingsSheet
        isPresented={settingsOpen}
        onDismiss={() => setSettingsOpen(false)}
      />
    </View>
  );
}
