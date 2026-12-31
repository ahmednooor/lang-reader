import { getApp } from '@react-native-firebase/app';
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  Schema,
  type GenerativeModel,
} from '@react-native-firebase/ai';
import {
  initializeAppCheck,
  ReactNativeFirebaseAppCheckProvider,
} from '@react-native-firebase/app-check';

import { appConfig } from '@/config/app';

let model: GenerativeModel | null = null;

function passageModel(): GenerativeModel {
  if (model) return model;

  const app = getApp();
  const provider = new ReactNativeFirebaseAppCheckProvider();
  provider.configure({
    android: { provider: __DEV__ ? 'debug' : 'playIntegrity' },
    apple: {
      provider: __DEV__ ? 'debug' : 'appAttestWithDeviceCheckFallback',
    },
  });
  const appCheck = initializeAppCheck(app, {
    provider,
    isTokenAutoRefreshEnabled: true,
  });

  model = getGenerativeModel(
    getAI(app, { appCheck, backend: new GoogleAIBackend() }),
    {
      model: appConfig.geminiModel,
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: Schema.object({
          properties: {
            language: Schema.string(),
            direction: Schema.enumString({ enum: ['ltr', 'rtl'] }),
            translation: Schema.string(),
            tokens: Schema.array({
              items: Schema.object({
                properties: {
                  token: Schema.string(),
                  literalMeaning: Schema.string(),
                  contextualMeaning: Schema.string(),
                  example: Schema.string(),
                  targetExample: Schema.string(),
                },
              }),
            }),
          },
        }),
      },
    },
  );
  return model;
}

export async function completePassage(prompt: string): Promise<string> {
  const result = await passageModel().generateContent(prompt);
  const text = result.response.text();
  if (!text) {
    throw new Error('Gemini returned an unexpected result');
  }
  return text;
}
