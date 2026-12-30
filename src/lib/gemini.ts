import { GoogleGenAI, Type } from '@google/genai/web';
import Constants from 'expo-constants';

import { appConfig } from '@/config/app';

export type ReadingToken = {
  token: string;
  literalMeaning: string;
  contextualMeaning: string;
  example: string;
  targetExample: string;
};

export type Reading = {
  passage: string;
  tokens: ReadingToken[];
};

function apiKey(): string {
  const value = Constants.expoConfig?.extra?.geminiApiKey;
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error('Gemini is not configured');
  }
  return value;
}

export async function processPassage(passage: string): Promise<Reading> {
  const ai = new GoogleGenAI({ apiKey: apiKey() });
  const response = await ai.models.generateContent({
    model: appConfig.geminiModel,
    contents: [
      'Passage:',
      passage,
      '',
      'Task:',
      "Split the passage into the grammatical tokens of its language, using that language's own word boundaries.",
      'Keep every punctuation mark as its own token, separate from words.',
      'Keep every space character as its own token. The token text is the space itself, not the word "space".',
      'Keep every line break as its own token.',
      'Keep the tokens in order. Do not drop, merge, or invent characters. Joining the token texts must reproduce the passage exactly.',
      'For each token, give the literal meaning, the contextual meaning, one example sentence in English, and that same example in the language of the passage as targetExample.',
      '',
      'JSON Output Format:',
      '{"tokens": [{"token": "...", "literalMeaning": "...", "contextualMeaning": "...", "example": "...", "targetExample": "..."}, ...]}',
      'Do not pretty-print the JSON. Whitespace that belongs to the passage stays inside token strings.',
    ].join('\n'),
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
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
        required: ['tokens'],
      },
    },
  });

  if (!response.text) {
    throw new Error('Gemini returned an unexpected result');
  }

  let jsonResponse: Reading = { passage, tokens: [] };
  try {
    const parsed = JSON.parse(response.text) as Reading;
    if (!Array.isArray(parsed.tokens)) {
      throw new Error('Gemini returned an unexpected result');
    }
    jsonResponse = { passage, tokens: parsed.tokens };
  } catch {
    throw new Error('Gemini returned an unexpected result');
  }

  console.log(jsonResponse);

  return jsonResponse;
}
