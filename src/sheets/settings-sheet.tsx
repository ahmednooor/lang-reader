import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { geminiApiKey, setGeminiApiKey } from '@/lib/gemini';
import {
  colorsFor,
  setThemePreference,
  spacing,
  themes,
  useScheme,
  useThemePreference,
  type ThemePreference,
} from '@/lib/theme';
import { useReader } from '@/lib/reader';
import { useStrings } from '@/localization';

export function SettingsSheet() {
  const isPresented = useReader((state) => state.settingsOpen);
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const theme = useThemePreference();
  const themeOptions: { id: ThemePreference; label: string }[] = [
    { id: 'system', label: strings.themeSystem },
    { id: 'light', label: strings.themeLight },
    { id: 'dark', label: strings.themeDark },
  ];
  const sheetRef = useRef<TrueSheet>(null);
  const open = useRef(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    setApiKey(geminiApiKey());
  }, []);

  useEffect(() => {
    if (isPresented) {
      open.current = true;
      void sheetRef.current?.present();
      return;
    }
    if (!open.current) return;
    open.current = false;
    void sheetRef.current?.dismiss();
  }, [isPresented]);

  const dismissKeyboard = (event?: {
    nativeEvent?: { target?: unknown };
    target?: unknown;
  }) => {
    if (Platform.OS === 'web') {
      const target = event?.nativeEvent?.target ?? event?.target ?? null;
      if (target instanceof Element && target.closest('textarea, input'))
        return;
    }
    inputRef.current?.blur();
    Keyboard.dismiss();
  };

  return (
    <TrueSheet
      ref={sheetRef}
      detents={[0.6, 0.8]}
      grabber
      cornerRadius={16}
      backgroundStyle={{ backgroundColor: colors.background }}
      style={{ flex: 1 }}
      onDidDismiss={() => {
        open.current = false;
        useReader.getState().closeSettings();
      }}
    >
      <TouchableWithoutFeedback
        accessible={false}
        focusable={false}
        onPress={dismissKeyboard}
      >
        <View
          className="w-full max-w-2xl mx-auto flex-1 gap-2"
          style={[
            themes[scheme],
            {
              flex: 1,
              padding: spacing.rem,
              backgroundColor: colors.background,
            },
          ]}
        >
          <Text className="font-sans-semibold text-lg mb-2">
            {strings.settings}
          </Text>
          <Text>{strings.appName}</Text>
          <Text>{strings.version}</Text>
          <View className="mt-4 gap-2">
            <Text>{strings.theme}</Text>
            <View className="flex-row gap-2">
              {themeOptions.map((option) => (
                <Button
                  key={option.id}
                  variant={theme === option.id ? 'secondary' : 'outline'}
                  accessibilityState={{ selected: theme === option.id }}
                  className="min-w-0 flex-1 shrink"
                  onPress={() => setThemePreference(option.id)}
                >
                  <Text numberOfLines={1}>{option.label}</Text>
                </Button>
              ))}
            </View>
          </View>
          <View className="mt-4 gap-2">
            <Text>{strings.apiKey}</Text>
            <TextInput
              ref={inputRef}
              value={apiKey}
              onChangeText={(next) => {
                setApiKey(next);
                setGeminiApiKey(next);
              }}
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus={false}
              autoComplete="off"
              textContentType="none"
              importantForAutofill="no"
              secureTextEntry
              placeholder={strings.apiKeyPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 font-sans text-base text-foreground placeholder:text-muted-foreground"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </TrueSheet>
  );
}
