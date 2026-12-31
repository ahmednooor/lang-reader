import { BottomSheet, Host, RNHostView } from '@expo/ui';
import { Check, X } from 'lucide-react-native';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { MissingApiKeyError, processPassage, type Reading } from '@/lib/gemini';
import { passageModifiers } from '@/lib/ios-sheet';
import { colorsFor, NAV_THEME, spacing, themes, typography } from '@/lib/theme';
import { strings } from '@/localization';

type PassageSheetProps = {
  isPresented: boolean;
  passage: string;
  onDismiss: () => void;
  onSave: (reading: Reading) => void;
};

function useKeyboardOverlap() {
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const show = Keyboard.addListener(showEvent, (event) => {
      setOverlap(event.endCoordinates.height);
    });
    const hide = Keyboard.addListener(hideEvent, () => setOverlap(0));

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return overlap;
}

export function PassageSheet({
  isPresented,
  passage,
  onDismiss,
  onSave,
}: PassageSheetProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = colorsFor(scheme);
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const keyboardOverlap = useKeyboardOverlap();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [draft, setDraft] = useState(passage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const keyboardOpen = keyboardOverlap > 0;
  const bottomInset = keyboardOpen ? keyboardOverlap : insets.bottom;
  const dismissKeyboard = (event?: {
    nativeEvent?: { target?: unknown };
    target?: unknown;
  }) => {
    if (Platform.OS === 'web') {
      const target = event?.nativeEvent?.target ?? event?.target ?? null;
      if (target instanceof Element && target.closest('textarea, input'))
        return;
    }
    inputRef.current?.blur();
    Keyboard.dismiss();
  };

  useEffect(() => {
    if (isPresented) {
      setDraft(passage);
      setError(null);
      setLoading(false);
    }
  }, [isPresented, passage]);

  const sheet = (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={() => {
        if (!loading) onDismiss();
      }}
      showDragIndicator
      snapPoints={
        keyboardOpen ? ['full'] : [{ fraction: 0.6 }, { fraction: 0.8 }]
      }
      contentPadding={0}
      containerColor={NAV_THEME[scheme].colors.background}
      contentColor={NAV_THEME[scheme].colors.text}
      shouldDismissOnBackPress={!loading}
      shouldDismissOnClickOutside={!loading}
      modifiers={passageModifiers(loading, keyboardOpen)}
    >
      <RNHostView
        style={{
          width: '100%',
          backgroundColor: colors.background,
        }}
      >
        <TouchableWithoutFeedback
          accessible={false}
          focusable={false}
          onPress={dismissKeyboard}
        >
          <View
            className="w-full max-w-2xl mx-auto flex-1 gap-4"
            style={[
              themes[scheme],
              {
                width: '100%',
                flex: 1,
                height: keyboardOpen ? screenHeight - insets.top : undefined,
                minHeight: keyboardOpen
                  ? undefined
                  : screenHeight * 0.5 - spacing.rem,
                padding: spacing.rem,
                backgroundColor: colors.background,
              },
              { paddingBottom: bottomInset + spacing.rem },
            ]}
          >
            <View className="w-full flex flex-row items-center justify-between gap-4">
              <Text className="flex-1 font-sans-medium">
                {strings.enterYourText}
              </Text>
              <Button
                size="icon"
                variant="outline"
                accessibilityLabel={strings.discard}
                disabled={loading}
                onPress={() => {
                  if (!loading) onDismiss();
                }}
              >
                <X color={colors.foreground} size={typography.icon} />
              </Button>
            </View>

            <TextInput
              ref={inputRef}
              autoFocus
              multiline
              className="w-full flex-1 self-stretch rounded-lg border border-border bg-background p-4 font-sans text-base text-foreground placeholder:text-muted-foreground"
              style={{ flexGrow: 1, height: 0, width: '100%' }}
              editable={!loading}
              value={draft}
              onChangeText={(next) => {
                setDraft(next);
                setError(null);
              }}
              placeholder={strings.passagePlaceholder}
              textAlignVertical="top"
            />

            {error ? (
              <Text className="w-full text-sm text-destructive">{error}</Text>
            ) : null}

            <View className="w-full h-11 flex-row items-center justify-end">
              {loading ? (
                <ActivityIndicator color={colors.foreground} />
              ) : (
                <Button
                  size="icon"
                  accessibilityLabel={strings.save}
                  onPress={() => {
                    const next = draft.trim();
                    if (!next) {
                      setError(strings.emptyPassage);
                      return;
                    }
                    setError(null);
                    setLoading(true);
                    processPassage(next)
                      .then(onSave)
                      .catch((error) =>
                        setError(
                          error instanceof MissingApiKeyError
                            ? strings.missingApiKey
                            : strings.passageError,
                        ),
                      )
                      .finally(() => setLoading(false));
                  }}
                >
                  <Check
                    color={colors.primaryForeground}
                    size={typography.icon}
                  />
                </Button>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </RNHostView>
    </BottomSheet>
  );

  if (Platform.OS !== 'ios') return sheet;

  return (
    <Host
      ignoreSafeArea="all"
      pointerEvents="none"
      style={{ position: 'absolute' }}
    >
      {sheet}
    </Host>
  );
}
