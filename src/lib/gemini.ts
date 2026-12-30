import { GoogleGenAI, Type } from '@google/genai/web';
import Constants from 'expo-constants';

import { appConfig } from '@/config/app';

export type ReadingWord = {
  word: string;
  literalMeaning: string;
  contextualMeaning: string;
  example: string;
  targetExample: string;
};

export type Reading = {
  passage: string;
  words: ReadingWord[];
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
      'Break the passage into words.',
      'Translate and give both, the literal meaning and the contextual meaning of each word and one example of it being used in a sentence in english in the following json format.',
      'Also give that same example sentence in the language of the passage as targetExample.',
      '',
      'JSON Output Format:',
      '{"words": [{"word": "...", "literalMeaning": "...", "contextualMeaning": "...", "example": "...", "targetExample": "..."}, ...]}',
      "Don't add new lines or formatting in JSON output to save tokens.",
    ].join('\n'),
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          words: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                literalMeaning: { type: Type.STRING },
                contextualMeaning: { type: Type.STRING },
                example: { type: Type.STRING },
                targetExample: { type: Type.STRING },
              },
              required: ['word', 'literalMeaning', 'contextualMeaning', 'example', 'targetExample'],
            },
          },
        },
        required: ['words'],
      },
    },
  });

  if (!response.text) {
    throw new Error('Gemini returned an unexpected result');
  }

  let jsonResponse: Reading = { passage, words: [] };
  try {
    // const tempDummyResponseText =
    //   '{"words": [{"word": "På", "literalMeaning": "On", "contextualMeaning": "On"}, {"word": "lørdag", "literalMeaning": "Saturday", "contextualMeaning": "Saturday"}, {"word": "morgen", "literalMeaning": "morning", "contextualMeaning": "morning"}, {"word": "våknet", "literalMeaning": "woke", "contextualMeaning": "woke up"}, {"word": "Jonas", "literalMeaning": "Jonas", "contextualMeaning": "Jonas"}, {"word": "tidlig", "literalMeaning": "early", "contextualMeaning": "early"}, {"word": "fordi", "literalMeaning": "because", "contextualMeaning": "because"}, {"word": "det", "literalMeaning": "it", "contextualMeaning": "it"}, {"word": "snødde", "literalMeaning": "snowed", "contextualMeaning": "was snowing"}, {"word": "ute", "literalMeaning": "outside", "contextualMeaning": "outside"}, {"word": "Han", "literalMeaning": "He", "contextualMeaning": "He"}, {"word": "lagde", "literalMeaning": "made", "contextualMeaning": "made"}, {"word": "kaffe", "literalMeaning": "coffee", "contextualMeaning": "coffee"}, {"word": "tok", "literalMeaning": "took", "contextualMeaning": "put"}, {"word": "på", "literalMeaning": "on", "contextualMeaning": "on"}, {"word": "seg", "literalMeaning": "himself", "contextualMeaning": "himself"}, {"word": "ullgenser", "literalMeaning": "wool sweater", "contextualMeaning": "wool sweater"}, {"word": "og", "literalMeaning": "and", "contextualMeaning": "and"}, {"word": "gikk", "literalMeaning": "went", "contextualMeaning": "went"}, {"word": "en", "literalMeaning": "a", "contextualMeaning": "a"}, {"word": "tur", "literalMeaning": "trip/walk", "contextualMeaning": "walk"}, {"word": "i", "literalMeaning": "in", "contextualMeaning": "in"}, {"word": "nabolaget", "literalMeaning": "the neighborhood", "contextualMeaning": "the neighborhood"}, {"word": "før", "literalMeaning": "before", "contextualMeaning": "before"}, {"word": "han", "literalMeaning": "he", "contextualMeaning": "he"}, {"word": "møtte", "literalMeaning": "met", "contextualMeaning": "met"}, {"word": "en", "literalMeaning": "a", "contextualMeaning": "a"}, {"word": "venn", "literalMeaning": "friend", "contextualMeaning": "friend"}, {"word": "på", "literalMeaning": "at", "contextualMeaning": "at"}, {"word": "kafeen", "literalMeaning": "the cafe", "contextualMeaning": "the cafe"}, {"word": "De", "literalMeaning": "They", "contextualMeaning": "They"}, {"word": "snakket", "literalMeaning": "talked", "contextualMeaning": "talked"}, {"word": "om", "literalMeaning": "about", "contextualMeaning": "about"}, {"word": "jobb", "literalMeaning": "job", "contextualMeaning": "work"}, {"word": "ferieplaner", "literalMeaning": "vacation plans", "contextualMeaning": "vacation plans"}, {"word": "og", "literalMeaning": "and", "contextualMeaning": "and"}, {"word": "den", "literalMeaning": "the", "contextualMeaning": "the"}, {"word": "nye", "literalMeaning": "new", "contextualMeaning": "new"}, {"word": "filmen", "literalMeaning": "movie", "contextualMeaning": "movie"}, {"word": "på", "literalMeaning": "at", "contextualMeaning": "at"}, {"word": "kino", "literalMeaning": "cinema", "contextualMeaning": "the cinema"}, {"word": "og", "literalMeaning": "and", "contextualMeaning": "and"}, {"word": "etterpå", "literalMeaning": "afterwards", "contextualMeaning": "afterwards"}, {"word": "kjøpte", "literalMeaning": "bought", "contextualMeaning": "bought"}, {"word": "Jonas", "literalMeaning": "Jonas", "contextualMeaning": "Jonas"}, {"word": "litt", "literalMeaning": "little", "contextualMeaning": "some"}, {"word": "brød", "literalMeaning": "bread", "contextualMeaning": "bread"}, {"word": "og", "literalMeaning": "and", "contextualMeaning": "and"}, {"word": "ost", "literalMeaning": "cheese", "contextualMeaning": "cheese"}, {"word": "med", "literalMeaning": "with", "contextualMeaning": "with"}, {"word": "seg", "literalMeaning": "himself", "contextualMeaning": "himself"}, {"word": "hjem", "literalMeaning": "home", "contextualMeaning": "home"}]}';
    // jsonResponse = JSON.parse(tempDummyResponseText);
    jsonResponse = { ...JSON.parse(response.text), passage };
  } catch (error) {
    throw new Error('Gemini returned an unexpected result');
  }

  console.log(jsonResponse);

  return jsonResponse;
}
