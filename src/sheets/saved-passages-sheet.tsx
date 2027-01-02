import { TrueSheet, TrueSheetOverlay } from '@lodev09/react-native-true-sheet';
import { PortalHost } from '@rn-primitives/portal';
import { Trash2 } from 'lucide-react-native';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';

import { buttonVariants } from '@/components/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import {
  clearPassageCache,
  listCachedPassages,
  removeCachedPassage,
  type CachedPassage,
} from '@/lib/gemini';
import { useReader } from '@/lib/reader';
import { colorsFor, spacing, themes, typography, useScheme } from '@/lib/theme';
import { hostLocales, useStrings } from '@/localization';

// Android draws the sheet above the app's portal host, so its popovers need one above the sheet.
const portalHost = Platform.OS === 'android' ? 'saved-passages' : undefined;

export function SavedPassagesSheet() {
  const isPresented = useReader((state) => state.savedOpen);
  const openSaved = useReader((state) => state.openSaved);
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const sheetRef = useRef<TrueSheet>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const open = useRef(false);
  const [entries, setEntries] = useState<CachedPassage[]>([]);

  useEffect(() => {
    if (isPresented) {
      setEntries(listCachedPassages());
      open.current = true;
      void sheetRef.current?.present();
      return;
    }
    if (!open.current) return;
    open.current = false;
    void sheetRef.current?.dismiss();
  }, [isPresented]);

  return (
    <>
      <TrueSheet
        ref={sheetRef}
        scrollableRef={scrollRef}
        detents={[0.6, 0.8]}
        grabber
        cornerRadius={16}
        backgroundStyle={{ backgroundColor: colors.background }}
        style={{ flex: 1 }}
        onDidDismiss={() => {
          open.current = false;
          useReader.getState().closeSaved();
        }}
        header={
          <View
            className="w-full max-w-2xl mx-auto flex-row items-center justify-between gap-2 p-4"
            style={themes[scheme]}
          >
            <Text className="min-w-0 shrink font-sans-semibold text-lg">
              {strings.savedPassages}
            </Text>
            <Popover>
              <PopoverTrigger
                className={buttonVariants({ variant: 'secondary' })}
                accessibilityLabel={strings.deleteAll}
              >
                <Text className="font-sans-medium text-base text-secondary-foreground">
                  {strings.deleteAll}
                </Text>
              </PopoverTrigger>
              <PopoverContent
                portalHost={portalHost}
                side="bottom"
                align="end"
                className="w-56 gap-3"
              >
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
        }
      >
        <ScrollView
          ref={scrollRef}
          className="flex-1"
          style={themes[scheme]}
          contentContainerClassName="w-full max-w-2xl mx-auto px-4"
          contentContainerStyle={{ paddingBottom: spacing.rem }}
        >
          {entries.length === 0 ? (
            <Text className="py-8 text-center text-muted-foreground">
              {strings.emptyCache}
            </Text>
          ) : null}
          {entries.map((entry, index) => {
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
                  onPress={() => openSaved(entry)}
                >
                  <View className="flex-row gap-1">
                    <Text variant="muted" className="text-muted-foreground">
                      {index + 1}.
                    </Text>
                    <Text
                      variant="muted"
                      className="text-muted-foreground"
                      style={{
                        writingDirection: language?.rtl ? 'rtl' : 'ltr',
                      }}
                    >
                      {language?.label}
                    </Text>
                  </View>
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
                <Popover>
                  <PopoverTrigger
                    className={buttonVariants({
                      variant: 'secondary',
                      size: 'icon',
                    })}
                    accessibilityLabel={`${strings.delete} ${entry.passage}`}
                  >
                    <Trash2
                      color={colors.secondaryForeground}
                      size={typography.icon}
                    />
                  </PopoverTrigger>
                  <PopoverContent
                    portalHost={portalHost}
                    side="bottom"
                    align="end"
                    className="w-56 gap-3"
                  >
                    <Text>{strings.deleteConfirm}</Text>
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
                          removeCachedPassage(entry.locale, entry.passage);
                          setEntries(listCachedPassages());
                        }}
                      >
                        <Text className="font-sans-medium text-sm text-primary-foreground">
                          {strings.delete}
                        </Text>
                      </PopoverClose>
                    </View>
                  </PopoverContent>
                </Popover>
              </View>
            );
          })}
        </ScrollView>
      </TrueSheet>
      {portalHost ? (
        <TrueSheetOverlay>
          <PortalHost name={portalHost} />
        </TrueSheetOverlay>
      ) : null}
    </>
  );
}
