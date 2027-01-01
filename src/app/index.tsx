import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { processPassage } from '@/lib/gemini';
import { useReader } from '@/lib/reader';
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
  const screen = useReader((state) => state.screen);
  const reading = useReader((state) => state.reading);
  const setReading = useReader((state) => state.setReading);
  const closeWord = useReader((state) => state.closeWord);
  const appliedLocale = useRef(locale);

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
  }, [closeWord, locale, reading, setReading]);

  return (
    <View
      className={`flex-1 w-full max-w-2xl mx-auto`}
      style={[
        themes[scheme],
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <View className="w-full max-w-2xl flex-1 self-center px-4">
        {screen === 'saved' ? <SavedPassages /> : <Home />}
      </View>

      <PassageSheet />
      <SettingsSheet />
    </View>
  );
}
