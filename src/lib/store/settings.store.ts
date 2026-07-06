import { create } from 'zustand';

import type { LanguageCode } from '@/lib/i18n';
import { STORAGE_KEYS, storage } from '@/services/storage';

export type ThemePreference = 'system' | 'light' | 'dark';

interface SettingsState {
  themePreference: ThemePreference;
  language: LanguageCode;
  hydrated: boolean;
  hydrate: () => void;
  setThemePreference: (preference: ThemePreference) => void;
  setLanguage: (language: LanguageCode) => void;
}

/**
 * User settings persisted to MMKV. Initial state uses safe defaults; call
 * `hydrate()` from a client `useEffect` to restore persisted values.
 */
export const useSettingsStore = create<SettingsState>((set) => ({
  themePreference: 'system',
  language: 'en',
  hydrated: false,

  hydrate: () => {
    const themePreference =
      (storage.getString(STORAGE_KEYS.themePreference) as ThemePreference) ??
      'system';
    const language =
      (storage.getString(STORAGE_KEYS.language) as LanguageCode) ?? 'en';
    set({ themePreference, language, hydrated: true });
  },

  setThemePreference: (preference) => {
    storage.set(STORAGE_KEYS.themePreference, preference);
    set({ themePreference: preference });
  },

  setLanguage: (language) => {
    storage.set(STORAGE_KEYS.language, language);
    set({ language });
  },
}));
