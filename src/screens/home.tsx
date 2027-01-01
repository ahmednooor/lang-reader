import { List, Pencil, Plus, RotateCcw, Settings } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { HostLanguagePicker } from '@/components/host-language-picker';
import { PassageToken } from '@/components/passage-token';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Text } from '@/components/ui/text';
import type { Reading } from '@/lib/gemini';
import {
  colorsFor,
  controls,
  spacing,
  typography,
  useScheme,
} from '@/lib/theme';
import { useStrings } from '@/localization';

export function Home({
  reading,
  topInset,
  selection,
  closers,
  onOpenWord,
  onCloseWord,
  onCloseToken,
  onReset,
  onOpenSaved,
  onOpenPassage,
  onOpenSettings,
}: {
  reading: Reading | null;
  topInset: number;
  selection: number | null;
  closers: Map<number, () => void>;
  onOpenWord: (index: number) => void;
  onCloseWord: () => void;
  onCloseToken: (index: number) => void;
  onReset: () => void;
  onOpenSaved: () => void;
  onOpenPassage: () => void;
  onOpenSettings: () => void;
}) {
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const hasPassage = Boolean(reading);
  const direction = reading?.direction ?? 'ltr';

  return (
    <>
      <View className="items-center py-4">
        <Text className="text-center text-lg font-bold">{strings.appName}</Text>
      </View>

      <ScrollView
        contentContainerClassName={
          hasPassage ? '' : 'grow items-center justify-center'
        }
        contentContainerStyle={{
          paddingBottom: controls.minHeight + spacing.rem * 2,
        }}
        onScrollBeginDrag={onCloseWord}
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
                  topInset={topInset}
                  closers={closers}
                  onOpen={onOpenWord}
                  onClose={onCloseToken}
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
        onPress={onOpenSaved}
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
                    onPress={onReset}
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
            onPress={onOpenSettings}
          >
            <Settings
              color={colors.secondaryForeground}
              size={typography.icon}
            />
          </Button>
          <Button
            size="icon"
            accessibilityLabel={hasPassage ? strings.editText : strings.addText}
            onPress={onOpenPassage}
          >
            {hasPassage ? (
              <Pencil color={colors.primaryForeground} size={typography.icon} />
            ) : (
              <Plus color={colors.primaryForeground} size={typography.icon} />
            )}
          </Button>
        </View>
      </View>
    </>
  );
}
