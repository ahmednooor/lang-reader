import { useState } from 'react';
import { ScrollView, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PassageSheet } from '@/components/passage-sheet';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { appConfig } from '@/config/app';
import { type Reading } from '@/lib/gemini';
import { controls, spacing, themes } from '@/lib/theme';
import { strings } from '@/localization';

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [reading, setReading] = useState<Reading | null>(
    appConfig.initialPassage
      ? { passage: appConfig.initialPassage, words: [] }
      : null,
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const hasPassage = Boolean(reading);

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
          className="bg-card"
          contentContainerClassName={
            hasPassage ? 'p-4' : 'grow items-center justify-center p-4'
          }
          contentContainerStyle={{
            paddingBottom: controls.minHeight + spacing.rem * 2,
          }}
        >
          {hasPassage ? (
            <Text className="text-xl leading-loose">
              {reading?.words.map((word, index) => (
                <Text
                  key={`${index}-${word.word}`}
                  className="text-xl leading-loose"
                  onPress={() => {
                    console.log(
                      `${word.word} - ${word.literalMeaning} - ${word.contextualMeaning}`,
                    );
                  }}
                >
                  {word.word}{' '}
                </Text>
              ))}
            </Text>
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
        passage={reading?.passage ?? ''}
        onDismiss={() => setSheetOpen(false)}
        onSave={(next) => {
          setReading(next);
          setSheetOpen(false);
        }}
      />
    </View>
  );
}
