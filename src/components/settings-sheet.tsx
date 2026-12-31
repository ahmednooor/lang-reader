import { BottomSheet, Host, RNHostView } from '@expo/ui';
import { ignoreSafeArea } from '@expo/ui/swift-ui/modifiers';
import { Platform, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { clearPassageCache } from '@/lib/gemini';
import { NAV_THEME, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';

type SettingsSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
};

export function SettingsSheet({ isPresented, onDismiss }: SettingsSheetProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const insets = useSafeAreaInsets();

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
      modifiers={
        Platform.OS === 'ios'
          ? [ignoreSafeArea({ edges: 'bottom' })]
          : undefined
      }
    >
      <RNHostView style={{ width: '100%', backgroundColor: background }}>
        <View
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
