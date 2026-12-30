import { Pencil, Plus } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { ScrollView, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PassageSheet } from '@/components/passage-sheet';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { WordPopover, type WordAnchor } from '@/components/word-popover';
import { appConfig } from '@/config/app';
import { type Reading, type ReadingWord } from '@/lib/gemini';
import { colorsFor, controls, spacing, themes, typography } from '@/lib/theme';
import { strings } from '@/localization';

type WordSelection = {
  index: number;
  word: ReadingWord;
  anchor: WordAnchor;
};

function PassageWord({
  word,
  active,
  onHold,
  onPress,
}: {
  word: ReadingWord;
  active: boolean;
  onHold: () => void;
  onPress: (anchor: WordAnchor) => void;
}) {
  const ref = useRef<ComponentRef<typeof Text>>(null);

  return (
    <>
      <Text
        ref={ref}
        className={
          active
            ? 'bg-highlight text-xl leading-loose'
            : 'text-xl leading-loose'
        }
        onPressIn={onHold}
        onPress={() => {
          ref.current?.measureInWindow((x, y, width, height) => {
            onPress({ x, y, width, height });
          });
        }}
      >
        {word.word}
      </Text>
      <Text className="text-xl leading-loose"> </Text>
    </>
  );
}

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = colorsFor(scheme);
  const [reading, setReading] = useState<Reading | null>(
    appConfig.initialPassage
      ? { passage: appConfig.initialPassage, words: [] }
      : null,
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selection, setSelection] = useState<WordSelection | null>(null);
  const retainSelection = useRef(false);
  const hasPassage = Boolean(reading);
  const holdSelection = () => {
    retainSelection.current = true;
  };
  const releaseSelection = () => {
    if (retainSelection.current) {
      retainSelection.current = false;
      return;
    }
    setSelection(null);
  };

  return (
    <View
      className="flex-1 bg-background"
      style={[themes[scheme], { paddingTop: insets.top }]}
      onTouchCancel={() => {
        retainSelection.current = false;
      }}
      onTouchEnd={releaseSelection}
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
          onScrollBeginDrag={() => setSelection(null)}
        >
          {hasPassage ? (
            <View className="flex-row flex-wrap items-baseline">
              {reading?.words.map((word, index) => (
                <PassageWord
                  key={`${index}-${word.word}`}
                  word={word}
                  active={selection?.index === index}
                  onHold={holdSelection}
                  onPress={(anchor) => {
                    setSelection({ index, word, anchor });
                  }}
                />
              ))}
            </View>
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
            right: spacing.rem,
            bottom: spacing.rem,
            zIndex: 1,
            alignItems: 'flex-end',
          }}
        >
          <Button
            size="icon"
            accessibilityLabel={hasPassage ? strings.editText : strings.addText}
            onPress={() => {
              setSelection(null);
              setSheetOpen(true);
            }}
          >
            {hasPassage ? (
              <Pencil color={colors.primaryForeground} size={typography.icon} />
            ) : (
              <Plus color={colors.primaryForeground} size={typography.icon} />
            )}
          </Button>
        </View>
      </View>

      <PassageSheet
        isPresented={sheetOpen}
        passage={reading?.passage ?? ''}
        onDismiss={() => setSheetOpen(false)}
        onSave={(next) => {
          setReading(next);
          setSelection(null);
          setSheetOpen(false);
        }}
      />
      {selection ? (
        <WordPopover
          word={selection.word}
          anchor={selection.anchor}
          onHold={holdSelection}
        />
      ) : null}
    </View>
  );
}
