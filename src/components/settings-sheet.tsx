import { BottomSheet, Host, RNHostView } from '@expo/ui';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { clearPassageCache, geminiApiKey, setGeminiApiKey } from '@/lib/gemini';
import { settingsModifiers } from '@/lib/ios-sheet';
import { NAV_THEME, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';

type SettingsSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
};

export function SettingsSheet({ isPresented, onDismiss }: SettingsSheetProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const insets = useSafeAreaInsets();
  const [apiKey, setApiKey] = useState('');
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    setApiKey(geminiApiKey());
  }, []);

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

  const background = NAV_THEME[scheme].colors.background;
  const sheet = (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={onDismiss}
      showDragIndicator
      snapPoints={[{ fraction: 0.6 }, { fraction: 0.8 }]}
      contentPadding={0}
      containerColor={background}
      contentColor={NAV_THEME[scheme].colors.text}
      modifiers={settingsModifiers()}
    >
      <RNHostView style={{ width: '100%', backgroundColor: background }}>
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
                width: '100%',
                flex: 1,
                padding: spacing.rem,
                paddingBottom: insets.bottom + spacing.rem,
                backgroundColor: background,
              },
            ]}
          >
            <Text className="font-sans-semibold text-xl mb-2">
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
      </RNHostView>
    </BottomSheet>
  );

  if (Platform.OS !== 'ios') return sheet;

  return (
    <Host
      ignoreSafeArea="all"
      pointerEvents="none"
      style={{ position: 'absolute' }}
    >
      {sheet}
    </Host>
  );
}
