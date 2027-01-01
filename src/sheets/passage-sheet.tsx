import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { Check } from 'lucide-react-native';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Platform,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { MissingApiKeyError, processPassage } from '@/lib/gemini';
import { useReader } from '@/lib/reader';
import { colorsFor, spacing, themes, typography, useScheme } from '@/lib/theme';
import { useStrings } from '@/localization';

export function PassageSheet() {
  const isPresented = useReader((state) => state.passageOpen);
  const passage = useReader((state) => state.reading?.passage ?? '');
  const scheme = useScheme();
  const colors = colorsFor(scheme);
  const strings = useStrings();
  const sheetRef = useRef<TrueSheet>(null);
  const open = useRef(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [draft, setDraft] = useState(passage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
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

  useEffect(() => {
    if (isPresented) {
      open.current = true;
      void sheetRef.current?.present();
      return;
    }
    if (!open.current) return;
    open.current = false;
    void sheetRef.current?.dismiss();
  }, [isPresented]);

  return (
    <TrueSheet
      ref={sheetRef}
      detents={[0.6, 0.8]}
      grabber
      dismissible={!loading}
      cornerRadius={16}
      backgroundStyle={{ backgroundColor: colors.background }}
      style={{ flex: 1 }}
      onDidDismiss={() => {
        open.current = false;
        if (!loading) useReader.getState().closePassage();
      }}
      header={
        <View
          className="w-full max-w-2xl mx-auto px-4 pt-4"
          style={themes[scheme]}
        >
          <Text className="font-sans-semibold text-lg">
            {strings.enterYourText}
          </Text>
        </View>
      }
      footer={
        <View
          className="w-full max-w-2xl mx-auto h-11 flex-row items-center justify-end px-4 py-10"
          style={[themes[scheme], { backgroundColor: colors.background }]}
        >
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
                  .then((reading) => useReader.getState().saveReading(reading))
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
              <Check color={colors.primaryForeground} size={typography.icon} />
            </Button>
          )}
        </View>
      }
      footerStyle={{ backgroundColor: colors.background }}
    >
      <TouchableWithoutFeedback
        accessible={false}
        focusable={false}
        onPress={dismissKeyboard}
      >
        <View
          className="w-full max-w-2xl mx-auto flex-1 gap-4 px-4 pb-0.5"
          style={[
            themes[scheme],
            {
              flex: 1,
              paddingTop: spacing.rem,
              backgroundColor: colors.background,
            },
          ]}
        >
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
        </View>
      </TouchableWithoutFeedback>
    </TrueSheet>
  );
}
