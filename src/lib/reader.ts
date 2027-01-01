import { Platform } from 'react-native';
import { create } from 'zustand';

import { appConfig } from '@/config/app';
import type { CachedPassage, Reading } from '@/lib/gemini';

export const wordClosers = new Map<number, () => void>();

type ReaderState = {
  screen: 'home' | 'saved';
  settingsOpen: boolean;
  passageOpen: boolean;
  reading: Reading | null;
  selection: number | null;
  showHome: () => void;
  showSaved: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  openPassage: () => void;
  closePassage: () => void;
  setReading: (reading: Reading | null) => void;
  saveReading: (reading: Reading) => void;
  resetReading: () => void;
  openSaved: (entry: CachedPassage) => void;
  openWord: (index: number) => void;
  closeWord: () => void;
  closeToken: (index: number) => void;
};

const initialReading: Reading | null = appConfig.initialPassage
  ? {
      passage: appConfig.initialPassage,
      language: '',
      direction: 'ltr',
      translation: '',
      tokens: [],
    }
  : null;

export const useReader = create<ReaderState>((set, get) => {
  const clearSelection = () => {
    const selection = get().selection;
    if (selection === null) return;
    wordClosers.get(selection)?.();
    set({ selection: null });
  };

  return {
    screen: 'home',
    settingsOpen: false,
    passageOpen: false,
    reading: initialReading,
    selection: null,
    showHome: () => set({ screen: 'home' }),
    showSaved: () => {
      clearSelection();
      set({ passageOpen: false, settingsOpen: false, screen: 'saved' });
    },
    openSettings: () => {
      clearSelection();
      set({ passageOpen: false, settingsOpen: true });
    },
    closeSettings: () => set({ settingsOpen: false }),
    openPassage: () => {
      clearSelection();
      set({ settingsOpen: false, passageOpen: true });
    },
    closePassage: () => set({ passageOpen: false }),
    setReading: (reading) => set({ reading }),
    saveReading: (reading) => {
      clearSelection();
      set({ reading, passageOpen: false });
    },
    resetReading: () => {
      clearSelection();
      set({
        reading: null,
        passageOpen: false,
        settingsOpen: false,
      });
    },
    openSaved: (entry) => {
      clearSelection();
      set({
        passageOpen: false,
        settingsOpen: false,
        screen: 'home',
        reading: {
          passage: entry.passage,
          language: entry.language,
          direction: entry.direction,
          translation: entry.translation,
          tokens: entry.tokens,
        },
      });
    },
    openWord: (index) => {
      // On web the open card already closes when the next word is clicked.
      // Closing it here moves focus back to the old word and dismisses the new card.
      if (Platform.OS !== 'web') {
        wordClosers.forEach((close, other) => {
          if (other !== index) close();
        });
      }
      set({ selection: index });
    },
    closeWord: clearSelection,
    closeToken: (index) => {
      if (get().selection !== index) return;
      set({ selection: null });
    },
  };
});
