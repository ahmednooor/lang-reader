import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Button, buttonVariants } from '@/components/ui/button';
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
import { colorsFor, controls, spacing, typography, useScheme } from '@/lib/theme';
import { useReader } from '@/lib/reader';
import { hostLocales, useStrings } from '@/localization';

export function SavedPassages() {
  const showHome = useReader((state) => state.showHome);
  const openSaved = useReader((state) => state.openSaved);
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
          onPress={showHome}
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
                  onPress={() => openSaved(entry)}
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
                  <PopoverContent side="bottom" align="end" className="w-56 gap-3">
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
      )}
    </>
  );
}
