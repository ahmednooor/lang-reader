import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { clearPassageCache, geminiApiKey, setGeminiApiKey } from '@/lib/gemini';
import { colorsFor, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';

type SettingsSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
};

export function SettingsSheet({ isPresented, onDismiss }: SettingsSheetProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = colorsFor(scheme);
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
        onDismiss();
      }}
    >
      <TouchableWithoutFeedback
        accessible={false}
        focusable={false}
        onPress={dismissKeyboard}
      >
        <View
          className="w-full max-w-2xl mx-auto flex-1 gap-4"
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
          <Text variant="muted">{strings.appName}</Text>
          <Text variant="muted">{strings.version}</Text>
          <View className="mt-2 gap-2">
            <Text variant="muted">{strings.apiKey}</Text>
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
          <View className="mt-6 gap-2 border-t border-b border-border py-8">
            <Button
              variant="secondary"
              className="self-start"
              accessibilityLabel={strings.resetCache}
              onPress={clearPassageCache}
            >
              <Text>{strings.resetCache}</Text>
            </Button>
            <Text variant="muted">{strings.resetCacheHint}</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </TrueSheet>
  );
}
