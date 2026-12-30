import { Pencil, Plus, RotateCcw, Settings } from 'lucide-react-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Platform, ScrollView, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PassageSheet } from '@/components/passage-sheet';
import { SettingsSheet } from '@/components/settings-sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import { WordPopover, type WordAnchor } from '@/components/word-popover';
import { appConfig } from '@/config/app';
import { type Reading, type ReadingToken } from '@/lib/gemini';
import { colorsFor, controls, spacing, themes, typography } from '@/lib/theme';
import { strings } from '@/localization';

type TokenSelection = {
  index: number;
  token: ReadingToken;
  anchor: WordAnchor;
};

function PassageToken({
  token,
  active,
  onHold,
  onPress,
}: {
  token: ReadingToken;
  active: boolean;
  onHold: () => void;
  onPress: (anchor: WordAnchor) => void;
}) {
  const ref = useRef<ComponentRef<typeof Text>>(null);

  return (
    <Text
      ref={ref}
      className={
        active
          ? 'bg-highlight text-xl leading-loose tracking-wide'
          : 'text-xl leading-loose tracking-wide'
      }
      onPressIn={onHold}
      onPress={(event) => {
        const { pageX, pageY } = event.nativeEvent;
        // text-xl is 1.25rem and leading-loose is 2, so the line is 2.5rem.
        // Center that line on the tap so the arrow sits just outside the word.
        const lineHeight = spacing.rem * 2.5;
        const tapped = {
          x: pageX,
          y: pageY - lineHeight / 2,
          width: 0,
          height: lineHeight,
        };
        // Nested Text is virtual on native, so measureInWindow is 0×0.
        if (Platform.OS !== 'web') {
          onPress(tapped);
          return;
        }
        ref.current?.measureInWindow((x, y, width, height) => {
          onPress(
            width === 0 && height === 0 ? tapped : { x, y, width, height },
          );
        });
      }}
    >
      {token.token}
    </Text>
  );
}

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = colorsFor(scheme);
  const [reading, setReading] = useState<Reading | null>(
    appConfig.initialPassage
      ? {
          passage: appConfig.initialPassage,
          language: '',
          direction: 'ltr',
          translation: '',
          tokens: [],
        }
      : null,
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selection, setSelection] = useState<TokenSelection | null>(null);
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
          <Text className="text-center text-lg font-bold">
            {strings.appName}
          </Text>
        </View>

        <ScrollView
          className="bg-card"
          contentContainerClassName={
            hasPassage ? '' : 'grow items-center justify-center'
          }
          contentContainerStyle={{
            paddingBottom: controls.minHeight + spacing.rem * 2,
          }}
          onScrollBeginDrag={() => setSelection(null)}
        >
          {hasPassage ? (
            <>
              <Text
                className="text-xl leading-loose"
                style={{
                  writingDirection: reading?.direction ?? 'ltr',
                  textAlign: reading?.direction === 'rtl' ? 'right' : 'left',
                }}
              >
                {reading?.tokens?.map((token, index) => (
                  <PassageToken
                    key={`${index}-${token.token}`}
                    token={token}
                    active={selection?.index === index}
                    onHold={holdSelection}
                    onPress={(anchor) => {
                      setSelection({ index, token, anchor });
                    }}
                  />
                ))}
              </Text>
              {reading?.translation ? (
                <View className="mt-6 gap-2 border-t border-border pt-4">
                  <Text variant="muted">{strings.completeTranslation}</Text>
                  <Text className="text-base leading-7">
                    {reading.translation}
                  </Text>
                </View>
              ) : null}
            </>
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
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: spacing.rem / 2,
          }}
        >
          {hasPassage ? (
            <Popover>
              <PopoverTrigger
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'icon',
                })}
                accessibilityLabel={strings.reset}
              >
                <RotateCcw
                  color={colors.secondaryForeground}
                  size={typography.icon}
                />
              </PopoverTrigger>
              <PopoverContent side="top" align="end" className="w-56 gap-3">
                <Text>{strings.resetConfirm}</Text>
                <View className="flex-row justify-end gap-2">
                  <PopoverClose
                    className={buttonVariants({
                      size: 'sm',
                      variant: 'secondary',
                    })}
                  >
                    <Text className="font-sans-medium text-sm text-secondary-foreground">
                      {strings.cancel}
                    </Text>
                  </PopoverClose>
                  <PopoverClose
                    className={buttonVariants({ size: 'sm' })}
                    onPress={() => {
                      setSelection(null);
                      setSheetOpen(false);
                      setSettingsOpen(false);
                      setReading(null);
                    }}
                  >
                    <Text className="font-sans-medium text-sm text-primary-foreground">
                      {strings.reset}
                    </Text>
                  </PopoverClose>
                </View>
              </PopoverContent>
            </Popover>
          ) : null}
          <Button
            size="icon"
            variant="secondary"
            accessibilityLabel={strings.settings}
            onPress={() => {
              setSelection(null);
              setSheetOpen(false);
              setSettingsOpen(true);
            }}
          >
            <Settings
              color={colors.secondaryForeground}
              size={typography.icon}
            />
          </Button>
          <Button
            size="icon"
            accessibilityLabel={hasPassage ? strings.editText : strings.addText}
            onPress={() => {
              setSelection(null);
              setSettingsOpen(false);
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
      <SettingsSheet
        isPresented={settingsOpen}
        onDismiss={() => setSettingsOpen(false)}
      />
      {reading?.language ? (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: spacing.rem,
            right: 'auto',
            bottom: spacing.rem * 1.6,
            zIndex: 1,
          }}
        >
          <Text variant="muted" numberOfLines={1}>
            {reading.language} · {reading.direction.toUpperCase()}
          </Text>
        </View>
      ) : null}
      {selection ? (
        <WordPopover
          token={selection.token}
          anchor={selection.anchor}
          onHold={holdSelection}
        />
      ) : null}
    </View>
  );
}
