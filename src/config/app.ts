export const appConfig = {
  locale: 'en',
  fonts: {
    sans: 'NotoSans_400Regular',
    medium: 'NotoSans_500Medium',
    semibold: 'NotoSans_600SemiBold',
    bold: 'NotoSans_700Bold',
  },
  // initialPassage:
  //   'På lørdag morgen våknet Jonas tidlig fordi det snødde ute. Han lagde kaffe, tok på seg ullgenser og gikk en tur i nabolaget før han møtte en venn på kafeen. De snakket om jobb, ferieplaner og den nye filmen på kino, og etterpå kjøpte Jonas litt brød og ost med seg hjem.',
  initialPassage: '',
  geminiModel: 'gemini-3.5-flash-lite',
} as const;
