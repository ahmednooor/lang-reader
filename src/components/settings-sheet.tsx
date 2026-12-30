import { BottomSheet, RNHostView } from '@expo/ui';
import { useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { clearPassageCache } from '@/lib/gemini';
import { NAV_THEME, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';
import { Space } from 'lucide-react-native';

type SettingsSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
};

export function SettingsSheet({ isPresented, onDismiss }: SettingsSheetProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const insets = useSafeAreaInsets();

  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={onDismiss}
      showDragIndicator
      snapPoints={[{ fraction: 0.6 }, { fraction: 0.8 }]}
      contentPadding={0}
      containerColor={NAV_THEME[scheme].colors.background}
      contentColor={NAV_THEME[scheme].colors.text}
    >
      <RNHostView style={{ width: '100%' }}>
        <View
          style={[
            themes[scheme],
            {
              width: '100%',
              padding: spacing.rem,
              paddingBottom: insets.bottom + spacing.rem,
            },
          ]}
        >
          <Text className="font-sans-semibold text-xl">{strings.settings}</Text>
          <Space />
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
}
