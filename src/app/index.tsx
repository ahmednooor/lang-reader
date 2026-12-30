import { useState } from 'react';
import { ScrollView, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PassageSheet } from '@/components/passage-sheet';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { appConfig } from '@/config/app';
import { controls, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [passage, setPassage] = useState<string>(appConfig.initialPassage);
  const [sheetOpen, setSheetOpen] = useState(false);
  const hasPassage = passage.length > 0;

  return (
    <View
      className="flex-1 bg-background"
      style={[themes[scheme], { paddingTop: insets.top }]}
    >
      <View className="w-full max-w-2xl flex-1 self-center px-4">
        <View className="items-center py-4">
          <Text variant="h4" className="text-center">
            {strings.appName}
          </Text>
        </View>

        <ScrollView
          className="flex-1 rounded-lg border-hairline border-border bg-card"
          contentContainerClassName={
            hasPassage ? 'p-4' : 'grow items-center justify-center p-4'
          }
          contentContainerStyle={{
            paddingBottom: controls.minHeight + spacing.rem * 2,
          }}
        >
          {hasPassage ? (
            <Text className="text-passage">{passage}</Text>
          ) : (
            <Text variant="muted" className="text-center">
              {strings.emptyHint}
            </Text>
          )}
        </ScrollView>

        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: spacing.rem,
            zIndex: 1,
            alignItems: 'center',
          }}
        >
          <Button onPress={() => setSheetOpen(true)}>
            <Text>{hasPassage ? strings.editText : strings.addText}</Text>
          </Button>
        </View>
      </View>

      <PassageSheet
        isPresented={sheetOpen}
        passage={passage}
        onDismiss={() => setSheetOpen(false)}
        onSave={(next) => {
          setPassage(next);
          setSheetOpen(false);
        }}
      />
    </View>
  );
}
