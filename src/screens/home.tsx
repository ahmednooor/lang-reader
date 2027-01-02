import { Eraser, List, Pencil, Plus, Settings } from 'lucide-react-native';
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
import { useReader } from '@/lib/reader';
import { colorsFor, spacing, typography, useScheme } from '@/lib/theme';
import { useStrings } from '@/localization';

export function Home() {
  const reading = useReader((state) => state.reading);
  const closeWord = useReader((state) => state.closeWord);
  const resetReading = useReader((state) => state.resetReading);
  const showSaved = useReader((state) => state.showSaved);
  const openPassage = useReader((state) => state.openPassage);
  const openSettings = useReader((state) => state.openSettings);
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const hasPassage = Boolean(reading);
  const direction = reading?.direction ?? 'ltr';

  return (
    <>
      <Text
        className="bg-transparent text-center text-lg font-bold"
        style={{
          position: 'absolute',
          left: spacing.rem,
          right: spacing.rem,
          top: spacing.rem * 1.5,
          bottom: 'auto',
          height: 'auto',
        }}
      >
        {strings.appName}
      </Text>

      <ScrollView
        contentContainerClassName={
          hasPassage ? '' : 'grow items-center justify-center'
        }
        contentContainerStyle={{
          paddingTop: spacing.rem * 3,
          paddingBottom: spacing.rem * 4,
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
              className="bg-transparent"
            >
              {reading?.tokens?.map((token, index) => (
                <PassageToken
                  key={`${index}-${token.token}`}
                  token={token}
                  index={index}
                  direction={direction}
                />
              ))}
            </Text>
            {reading?.translation ? (
              <View className="mt-6 gap-2 border-t border-border pt-4">
                <Text variant="muted" className="text-muted-foreground">
                  {strings.completeTranslation}
                </Text>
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
        onPress={showSaved}
      >
        <List color={colors.secondaryForeground} size={typography.icon} />
      </Button>
      <Button
        size="icon"
        variant="secondary"
        accessibilityLabel={strings.settings}
        style={{
          position: 'absolute',
          top: spacing.rem,
          right: spacing.rem,
          zIndex: 1,
        }}
        onPress={openSettings}
      >
        <Settings color={colors.secondaryForeground} size={typography.icon} />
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
                <Eraser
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
                    onPress={resetReading}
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
            accessibilityLabel={hasPassage ? strings.editText : strings.addText}
            onPress={openPassage}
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
