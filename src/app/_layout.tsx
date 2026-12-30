import { NotoSerif_400Regular } from '@expo-google-fonts/noto-serif/400Regular';
import { NotoSerif_400Regular_Italic } from '@expo-google-fonts/noto-serif/400Regular_Italic';
import { NotoSerif_500Medium } from '@expo-google-fonts/noto-serif/500Medium';
import { NotoSerif_600SemiBold } from '@expo-google-fonts/noto-serif/600SemiBold';
import { NotoSerif_700Bold } from '@expo-google-fonts/noto-serif/700Bold';
import { NotoSerif_700Bold_Italic } from '@expo-google-fonts/noto-serif/700Bold_Italic';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [loaded, error] = useFonts([
    {
      fontFamily: 'Noto Serif',
      fontDefinitions: [
        { path: NotoSerif_400Regular, weight: 400, style: 'normal' },
        { path: NotoSerif_400Regular_Italic, weight: 400, style: 'italic' },
        { path: NotoSerif_500Medium, weight: 500, style: 'normal' },
        { path: NotoSerif_600SemiBold, weight: 600, style: 'normal' },
        { path: NotoSerif_700Bold, weight: 700, style: 'normal' },
        { path: NotoSerif_700Bold_Italic, weight: 700, style: 'italic' },
      ],
    },
  ]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
