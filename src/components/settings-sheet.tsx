import { BottomSheet, Host, RNHostView } from '@expo/ui';
import { useEffect, useState } from 'react';
import { Platform, TextInput, useColorScheme, View } from 'react-native';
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

  useEffect(() => {
    setApiKey(geminiApiKey());
  }, []);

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
          <Text className="font-sans-semibold text-xl">{strings.settings}</Text>
          <Text className="text-[0.5rem]">{'\n'}</Text>
          <Text variant="muted" className="mt-2">
            {strings.appName}
          </Text>
          <Text variant="muted" className="mt-2">
            {strings.version}
          </Text>
          <View className="mt-2 gap-2">
            <Text variant="muted">{strings.apiKey}</Text>
            <TextInput
              value={apiKey}
              onChangeText={(next) => {
                setApiKey(next);
                setGeminiApiKey(next);
              }}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              secureTextEntry
              placeholder={strings.apiKeyPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 font-sans text-base text-foreground placeholder:text-muted-foreground"
            />
          </View>
          <Button
            variant="secondary"
            className="mt-6 self-start"
            accessibilityLabel={strings.resetCache}
            onPress={clearPassageCache}
          >
            <Text>{strings.resetCache}</Text>
          </Button>
        </View>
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
