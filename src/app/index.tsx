import {
  ArrowLeft,
  ChevronDown,
  List,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
} from 'lucide-react-native';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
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
import { appConfig } from '@/config/app';
import {
  clearPassageCache,
  listCachedPassages,
  processPassage,
  removeCachedPassage,
  type CachedPassage,
  type Reading,
  type ReadingToken,
  type TextDirection,
} from '@/lib/gemini';
import {
  colorsFor,
  controls,
  spacing,
  themes,
  typography,
  useScheme,
} from '@/lib/theme';
import { cn } from '@/lib/utils';
import {
  hostLocales,
  setHostLocale,
  useHostLocale,
  useStrings,
} from '@/localization';

type TokenTrigger = ComponentRef<typeof Text> & { close: () => void };

const popoverGap = spacing.rem / 2;

function HostLanguagePicker() {
  const locale = useHostLocale();
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const current =
    hostLocales.find((item) => item.id === locale) ?? hostLocales[0];

  return (
    <Popover style={{ alignSelf: 'flex-start', flexShrink: 0 }}>
      <PopoverTrigger
        className={buttonVariants({ variant: 'secondary' })}
        accessibilityLabel={current.label}
      >
        <Text
          numberOfLines={1}
          style={{ writingDirection: current.rtl ? 'rtl' : 'ltr' }}
        >
          {current.label}
        </Text>
        <ChevronDown color={colors.secondaryForeground} size={16} />
      </PopoverTrigger>
      <PopoverContent side="top" align="start" className="w-auto p-2">
        <ScrollView
          style={{ maxHeight: 320 }}
          contentContainerStyle={{ gap: 4 }}
        >
          {hostLocales.map((item) => (
            <PopoverClose
              key={item.id}
              className={cn(
                buttonVariants({
                  variant: item.id === locale ? 'secondary' : 'ghost',
                }),
                'w-full self-stretch',
              )}
              onPress={() => setHostLocale(item.id)}
            >
              <Text style={{ writingDirection: item.rtl ? 'rtl' : 'ltr' }}>
                {item.label}
              </Text>
            </PopoverClose>
          ))}
        </ScrollView>
      </PopoverContent>
    </Popover>
  );
}

function PassageToken({
  token,
  index,
  active,
  direction,
  topInset,
  closers,
  onOpen,
  onClose,
}: {
  token: ReadingToken;
  index: number;
  active: boolean;
  direction: TextDirection;
  topInset: number;
  closers: Map<number, () => void>;
  onOpen: (index: number) => void;
  onClose: (index: number) => void;
}) {
  const strings = useStrings();
  const ref = useRef<TokenTrigger>(null);
  const anchorY = useRef<number | null>(null);
  const contentHeight = useRef(0);
  const [below, setBelow] = useState(false);

  function placePopover() {
    const y = anchorY.current;
    const height = contentHeight.current;
    if (y === null || height === 0) return;
    const next = y - topInset < height + popoverGap;
    setBelow((current) => (current === next ? current : next));
  }

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    closers.set(index, () => node.close());
    return () => {
      closers.delete(index);
    };
  }, [closers, index]);

  if (token.token.includes('\n')) {
    return <View style={{ width: '100%' }} />;
  }

  return (
    <Popover
      style={{ alignSelf: 'flex-start' }}
      onOpenChange={(open) => {
        if (!open) {
          anchorY.current = null;
          setBelow(false);
          onClose(index);
          return;
        }
        ref.current?.measure((_x, _y, _width, _height, _pageX, pageY) => {
          anchorY.current = pageY;
          placePopover();
        });
        onOpen(index);
      }}
    >
      <PopoverTrigger asChild>
        <Text
          ref={ref}
          className={
            active
              ? `bg-highlight text-2xl leading-loose tracking-wide`
              : `text-2xl leading-loose tracking-wide`
          }
          style={{ writingDirection: direction }}
        >
          {token.token}
        </Text>
      </PopoverTrigger>
      <PopoverContent
        overlay={false}
        side={below ? 'bottom' : 'top'}
        sideOffset={popoverGap}
        align="center"
        className="w-64 gap-2"
        onLayout={(event) => {
          contentHeight.current = event.nativeEvent.layout.height;
          placePopover();
        }}
      >
        <Text className="font-sans-medium">{token.token}</Text>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.literalMeaning}
          </Text>
          <Text>{token.literalMeaning}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.contextualMeaning}
          </Text>
          <Text>{token.contextualMeaning}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.example}
          </Text>
          <Text>{token.example}</Text>
        </View>
        <View>
          <Text variant="muted" className="text-muted-foreground">
            {strings.targetExample}
          </Text>
          <Text style={{ writingDirection: direction }}>
            {token.targetExample}
          </Text>
        </View>
      </PopoverContent>
    </Popover>
  );
}

function CacheList({
  onBack,
  onOpen,
}: {
  onBack: () => void;
  onOpen: (entry: CachedPassage) => void;
}) {
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const [entries, setEntries] = useState<CachedPassage[]>([]);

  useEffect(() => {
    setEntries(listCachedPassages());
  }, []);

  return (
    <>
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          top: spacing.rem,
          left: spacing.rem,
          right: spacing.rem,
          zIndex: 1,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Button
          size="icon"
          variant="secondary"
          accessibilityLabel={strings.back}
          onPress={onBack}
        >
          <ArrowLeft
            color={colors.secondaryForeground}
            size={typography.icon}
          />
        </Button>
        <Popover>
          <PopoverTrigger
            className={buttonVariants({ variant: 'secondary' })}
            accessibilityLabel={strings.deleteAll}
          >
            <Text className="font-sans-medium text-base text-secondary-foreground">
              {strings.deleteAll}
            </Text>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end" className="w-56 gap-3">
            <Text>{strings.deleteAllConfirm}</Text>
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
                  clearPassageCache();
                  setEntries([]);
                }}
              >
                <Text className="font-sans-medium text-sm text-primary-foreground">
                  {strings.deleteAll}
                </Text>
              </PopoverClose>
            </View>
          </PopoverContent>
        </Popover>
      </View>

      {entries.length === 0 ? (
        <View
          className="flex-1 items-center justify-center"
          style={{ paddingTop: controls.icon }}
        >
          <Text className="text-center text-muted-foreground">
            {strings.emptyCache}
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingTop: spacing.rem + controls.icon + spacing.rem,
            paddingBottom: spacing.rem,
          }}
        >
          {entries.map((entry) => {
            const language = hostLocales.find(
              (item) => item.id === entry.locale,
            );
            return (
              <View
                key={`${entry.locale}\n${entry.passage}`}
                className="flex-row items-center gap-2 border-b border-border"
              >
                <Pressable
                  role="button"
                  accessibilityLabel={entry.passage}
                  className="min-w-0 flex-1 py-3"
                  onPress={() => onOpen(entry)}
                >
                  <Text
                    variant="muted"
                    className="text-muted-foreground"
                    style={{ writingDirection: language?.rtl ? 'rtl' : 'ltr' }}
                  >
                    {language?.label}
                  </Text>
                  <Text
                    numberOfLines={3}
                    style={{ writingDirection: entry.direction }}
                  >
                    {entry.passage}
                  </Text>
                  <Text
                    variant="muted"
                    className="text-muted-foreground"
                    numberOfLines={2}
                  >
                    {entry.translation}
                  </Text>
                </Pressable>
                <Button
                  size="icon"
                  variant="secondary"
                  accessibilityLabel={`${strings.delete} ${entry.passage}`}
                  onPress={() => {
                    removeCachedPassage(entry.locale, entry.passage);
                    setEntries(listCachedPassages());
                  }}
                >
                  <Trash2
                    color={colors.secondaryForeground}
                    size={typography.icon}
                  />
                </Button>
              </View>
            );
          })}
        </ScrollView>
      )}
    </>
  );
}

export default function ReaderScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const locale = useHostLocale();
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
  const [cacheOpen, setCacheOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selection, setSelection] = useState<number | null>(null);
  const closers = useRef(new Map<number, () => void>());
  const appliedLocale = useRef(locale);
  const hasPassage = Boolean(reading);
  const direction = reading?.direction ?? 'ltr';
  const closeWord = () => {
    setSelection((current) => {
      if (current !== null) closers.current.get(current)?.();
      return null;
    });
  };
  const openWord = (index: number) => {
    // On web the open card already closes when the next word is clicked.
    // Closing it here moves focus back to the old word and dismisses the new card.
    if (Platform.OS !== 'web') {
      closers.current.forEach((close, other) => {
        if (other !== index) close();
      });
    }
    setSelection(index);
  };

  useEffect(() => {
    if (appliedLocale.current === locale) return;
    appliedLocale.current = locale;
    closeWord();
    const passage = reading?.tokens.length ? reading.passage : '';
    if (!passage) return;
    let cancelled = false;
    processPassage(passage)
      .then((next) => {
        if (!cancelled) setReading(next);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [locale, reading]);

  return (
    <View
      className={`flex-1 w-full max-w-2xl mx-auto`}
      style={[
        themes[scheme],
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <View className="w-full max-w-2xl flex-1 self-center px-4">
        {cacheOpen ? (
          <CacheList
            onBack={() => setCacheOpen(false)}
            onOpen={(entry) => {
              closeWord();
              setSheetOpen(false);
              setSettingsOpen(false);
              setReading({
                passage: entry.passage,
                language: entry.language,
                direction: entry.direction,
                translation: entry.translation,
                tokens: entry.tokens,
              });
              setCacheOpen(false);
            }}
          />
        ) : (
          <>
            <View className="items-center py-4">
              <Text className="text-center text-lg font-bold">
                {strings.appName}
              </Text>
            </View>

            <ScrollView
              contentContainerClassName={
                hasPassage ? '' : 'grow items-center justify-center'
              }
              contentContainerStyle={{
                paddingBottom: controls.minHeight + spacing.rem * 2,
              }}
              onScrollBeginDrag={closeWord}
              className="py-4"
            >
              {hasPassage ? (
                <>
                  <Text
                    style={{
                      writingDirection: direction,
                    }}
                  >
                    {reading?.tokens?.map((token, index) => (
                      <PassageToken
                        key={`${index}-${token.token}`}
                        token={token}
                        index={index}
                        active={selection === index}
                        direction={direction}
                        topInset={insets.top}
                        closers={closers.current}
                        onOpen={openWord}
                        onClose={(closed) => {
                          setSelection((current) =>
                            current === closed ? null : current,
                          );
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
                <Text className="text-center text-muted-foreground">
                  {strings.emptyHint}
                </Text>
              )}
            </ScrollView>

            <Button
              size="icon"
              variant="secondary"
              accessibilityLabel={strings.savedPassages}
              style={{
                position: 'absolute',
                top: spacing.rem,
                left: spacing.rem,
                zIndex: 1,
              }}
              onPress={() => {
                closeWord();
                setSheetOpen(false);
                setSettingsOpen(false);
                setCacheOpen(true);
              }}
            >
              <List color={colors.secondaryForeground} size={typography.icon} />
            </Button>
            <View
              pointerEvents="box-none"
              style={{
                position: 'absolute',
                left: spacing.rem,
                right: spacing.rem,
                bottom: spacing.rem,
                zIndex: 1,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: spacing.rem / 2,
              }}
            >
              <HostLanguagePicker />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexShrink: 0,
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
                    <PopoverContent
                      side="top"
                      align="end"
                      className="w-56 gap-3"
                    >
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
                            closeWord();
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
                    closeWord();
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
                  accessibilityLabel={
                    hasPassage ? strings.editText : strings.addText
                  }
                  onPress={() => {
                    closeWord();
                    setSettingsOpen(false);
                    setSheetOpen(true);
                  }}
                >
                  {hasPassage ? (
                    <Pencil
                      color={colors.primaryForeground}
                      size={typography.icon}
                    />
                  ) : (
                    <Plus
                      color={colors.primaryForeground}
                      size={typography.icon}
                    />
                  )}
                </Button>
              </View>
            </View>
          </>
        )}
      </View>

      <PassageSheet
        isPresented={sheetOpen}
        passage={reading?.passage ?? ''}
        onDismiss={() => setSheetOpen(false)}
        onSave={(next) => {
          setReading(next);
          closeWord();
          setSheetOpen(false);
        }}
      />
      <SettingsSheet
        isPresented={settingsOpen}
        onDismiss={() => setSettingsOpen(false)}
      />
    </View>
  );
}
