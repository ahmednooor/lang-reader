import { GoogleGenAI, Type } from '@google/genai/web';
import Constants from 'expo-constants';

import { appConfig } from '@/config/app';

function apiKey(): string {
  const value = Constants.expoConfig?.extra?.geminiApiKey;
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error('Gemini is not configured');
  }
  return value;
}

export async function completePassage(prompt: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: apiKey() });
  const response = await ai.models.generateContent({
    model: appConfig.geminiModel,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          language: { type: Type.STRING },
          direction: {
            type: Type.STRING,
            format: 'enum',
            enum: ['ltr', 'rtl'],
          },
          translation: { type: Type.STRING },
          tokens: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                token: { type: Type.STRING },
                literalMeaning: { type: Type.STRING },
                contextualMeaning: { type: Type.STRING },
                example: { type: Type.STRING },
                targetExample: { type: Type.STRING },
              },
              required: [
                'token',
                'literalMeaning',
                'contextualMeaning',
                'example',
                'targetExample',
              ],
            },
          },
        },
        required: ['language', 'direction', 'translation', 'tokens'],
      },
    },
  });

  if (!response.text) {
    throw new Error('Gemini returned an unexpected result');
  }
  return response.text;
}
