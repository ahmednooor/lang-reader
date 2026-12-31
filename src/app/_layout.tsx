import '@/global.css';

import { NotoSans_400Regular } from '@expo-google-fonts/noto-sans/400Regular';
import { NotoSans_500Medium } from '@expo-google-fonts/noto-sans/500Medium';
import { NotoSans_600SemiBold } from '@expo-google-fonts/noto-sans/600SemiBold';
import { NotoSans_700Bold } from '@expo-google-fonts/noto-sans/700Bold';
import { TrueSheetProvider } from '@lodev09/react-native-true-sheet';
import { PortalHost } from '@rn-primitives/portal';
import { useFonts } from 'expo-font';
import { ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router/stack';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme as useNativeWindColorScheme } from 'nativewind';
import { useEffect } from 'react';
import { useColorScheme, View } from 'react-native';

import { appConfig } from '@/config/app';
import { NAV_THEME, themes } from '@/lib/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const systemScheme = useColorScheme();
  const { colorScheme, setColorScheme } = useNativeWindColorScheme();
  const scheme = systemScheme === 'dark' ? 'dark' : 'light';
  const [loaded, error] = useFonts({
    [appConfig.fonts.sans]: NotoSans_400Regular,
    [appConfig.fonts.medium]: NotoSans_500Medium,
    [appConfig.fonts.semibold]: NotoSans_600SemiBold,
    [appConfig.fonts.bold]: NotoSans_700Bold,
  });

  useEffect(() => {
    if (colorScheme !== scheme) {
      setColorScheme(scheme);
    }
  }, [colorScheme, scheme, setColorScheme]);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={NAV_THEME[scheme]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <TrueSheetProvider>
        <View className={scheme === 'dark' ? 'dark flex-1 bg-background' : 'flex-1 bg-background'} style={themes[scheme]}>
          <Stack screenOptions={{ headerShown: false }} />
          <PortalHost />
        </View>
      </TrueSheetProvider>
    </ThemeProvider>
  );
}
