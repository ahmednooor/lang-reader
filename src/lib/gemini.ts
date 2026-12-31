import { GoogleGenAI, Type } from '@google/genai/web';
import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

import { appConfig } from '@/config/app';

export type ReadingToken = {
  token: string;
  literalMeaning: string;
  contextualMeaning: string;
  example: string;
  targetExample: string;
};

export type TextDirection = 'ltr' | 'rtl';

export type Reading = {
  passage: string;
  language: string;
  direction: TextDirection;
  translation: string;
  tokens: ReadingToken[];
};

function textDirection(value: unknown): TextDirection | null {
  if (typeof value !== 'string') return null;
  const direction = value.trim().toLowerCase();
  return direction === 'ltr' || direction === 'rtl' ? direction : null;
}

export class MissingApiKeyError extends Error {
  constructor() {
    super('Missing Gemini API key');
    this.name = 'MissingApiKeyError';
  }
}

const keyName = 'gemini-api-key';
let storedKey: string | null = null;
let keyLoaded = false;

export function geminiApiKey(): string {
  if (!keyLoaded) {
    keyLoaded = true;
    const value = readStored(keyName)?.trim() ?? '';
    storedKey = value.length > 0 ? value : null;
  }
  return storedKey ?? '';
}

export function setGeminiApiKey(value: string) {
  const next = value.trim();
  storedKey = next.length > 0 ? next : null;
  keyLoaded = true;
  try {
    if (storedKey) writeStored(keyName, storedKey);
    else removeStored(keyName);
  } catch {
    // The in-memory key still covers this session.
  }
}

function apiKey(): string {
  const value = geminiApiKey();
  if (!value) throw new MissingApiKeyError();
  return value;
}

type CachedReading = Omit<Reading, 'passage'>;

// ponytail: every distinct passage is kept until the user resets the cache.
// Bump cacheVersion when the prompt changes.
const cacheVersion = 2;
const cacheName = 'passage-cache.json';
const memory = new Map<string, CachedReading>();
const pending = new Map<string, Promise<Reading>>();
let loaded = false;

function isCached(value: unknown): value is CachedReading {
  if (!value || typeof value !== 'object') return false;
  const reading = value as CachedReading;
  return (
    typeof reading.language === 'string' &&
    reading.language.length > 0 &&
    textDirection(reading.direction) !== null &&
    typeof reading.translation === 'string' &&
    reading.translation.length > 0 &&
    Array.isArray(reading.tokens)
  );
}

function readStored(name: string): string | null {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(name);
  }
  const file = new File(Paths.document, name);
  return file.exists ? file.textSync() : null;
}

function writeStored(name: string, value: string) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(name, value);
    return;
  }
  const file = new File(Paths.document, name);
  if (!file.exists) file.create();
  file.writeSync(value);
}

function removeStored(name: string) {
  if (Platform.OS === 'web') {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(name);
    return;
  }
  const file = new File(Paths.document, name);
  if (file.exists) file.delete();
}

function loadCache() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = readStored(cacheName);
    if (!raw) return;
    const parsed = JSON.parse(raw) as {
      version?: unknown;
      entries?: unknown;
    };
    if (
      parsed.version !== cacheVersion ||
      !parsed.entries ||
      typeof parsed.entries !== 'object'
    ) {
      return;
    }
    for (const [passage, value] of Object.entries(parsed.entries)) {
      if (isCached(value)) memory.set(passage, value);
    }
  } catch {
    // A broken cache should miss and call Gemini, not fail the save.
  }
}

function remember(passage: string, reading: CachedReading) {
  memory.set(passage, reading);
  try {
    writeStored(
      cacheName,
      JSON.stringify({
        version: cacheVersion,
        entries: Object.fromEntries(memory),
      }),
    );
  } catch {
    // The in-memory entry still covers this session.
  }
}

export function clearPassageCache() {
  memory.clear();
  loaded = true;
  try {
    removeStored(cacheName);
  } catch {
    // The in-memory cache is already empty.
  }
}

function recall(passage: string): Reading | null {
  loadCache();
  const hit = memory.get(passage);
  return hit ? { passage, ...hit } : null;
}

export async function processPassage(passage: string): Promise<Reading> {
  const hit = recall(passage);
  if (hit) return hit;
  const inflight = pending.get(passage);
  if (inflight) return inflight;

  const request = requestPassage(passage).finally(() => {
    pending.delete(passage);
  });
  pending.set(passage, request);
  return request;
}

async function requestPassage(passage: string): Promise<Reading> {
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
      'Detect the language of the passage. Return its English name as language.',
      'Detect the writing direction of the passage. Return direction as "ltr" or "rtl".',
      'Translate the complete passage into English as translation. Keep its paragraph breaks.',
      'For each token, give the literal meaning, the contextual meaning, one example sentence in English, and that same example in the language of the passage as targetExample.',
      '',
      'JSON Output Format:',
      '{"language": "...", "direction": "ltr", "translation": "...", "tokens": [{"token": "...", "literalMeaning": "...", "contextualMeaning": "...", "example": "...", "targetExample": "..."}, ...]}',
      'Do not pretty-print the JSON. Whitespace that belongs to the passage stays inside token strings.',
    ].join('\n'),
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

  let jsonResponse: Reading = {
    passage,
    language: '',
    direction: 'ltr',
    translation: '',
    tokens: [],
  };
  try {
    const parsed = JSON.parse(response.text) as {
      language?: unknown;
      direction?: unknown;
      translation?: unknown;
      tokens?: ReadingToken[];
    };
    const direction = textDirection(parsed.direction);
    if (
      typeof parsed.language !== 'string' ||
      parsed.language.trim().length === 0 ||
      direction === null ||
      typeof parsed.translation !== 'string' ||
      parsed.translation.trim().length === 0 ||
      !Array.isArray(parsed.tokens)
    ) {
      throw new Error('Gemini returned an unexpected result');
    }
    jsonResponse = {
      passage,
      language: parsed.language.trim(),
      direction,
      translation: parsed.translation.trim(),
      tokens: parsed.tokens,
    };
  } catch {
    throw new Error('Gemini returned an unexpected result');
  }

  remember(passage, {
    language: jsonResponse.language,
    direction: jsonResponse.direction,
    translation: jsonResponse.translation,
    tokens: jsonResponse.tokens,
  });

  return jsonResponse;
}
