import { BottomSheet, Host, RNHostView } from '@expo/ui';
import {
  ignoreSafeArea,
  interactiveDismissDisabled,
} from '@expo/ui/swift-ui/modifiers';
import { Check, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Platform,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { processPassage, type Reading } from '@/lib/gemini';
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
  const [draft, setDraft] = useState(passage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomInset = keyboardOverlap > 0 ? keyboardOverlap : insets.bottom;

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
      snapPoints={[{ fraction: 0.6 }, { fraction: 0.8 }]}
      contentPadding={0}
      containerColor={NAV_THEME[scheme].colors.background}
      contentColor={NAV_THEME[scheme].colors.text}
      shouldDismissOnBackPress={!loading}
      shouldDismissOnClickOutside={!loading}
      modifiers={
        Platform.OS === 'ios'
          ? [
              ignoreSafeArea({ edges: 'bottom' }),
              interactiveDismissDisabled(loading),
            ]
          : undefined
      }
    >
      <RNHostView
        style={{ width: '100%', backgroundColor: colors.background }}
      >
        <View
          className="w-full flex-1 gap-4"
          style={[
            themes[scheme],
            {
              width: '100%',
              flex: 1,
              minHeight: screenHeight * 0.5 - spacing.rem,
              padding: spacing.rem,
              backgroundColor: colors.background,
            },
            { paddingBottom: insets.bottom + spacing.rem },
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
                    .catch(() => setError(strings.passageError))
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
