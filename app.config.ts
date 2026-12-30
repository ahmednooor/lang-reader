import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'Lang Reader',
  slug: config.slug ?? 'lang-reader',
  extra: {
    ...config.extra,
    geminiApiKey: process.env.GEMINI_API_KEY,
  },
});
