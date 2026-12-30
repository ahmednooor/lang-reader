import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'the-reader',
  slug: config.slug ?? 'the-reader',
  extra: {
    ...config.extra,
    geminiApiKey: process.env.GEMINI_API_KEY,
  },
});
