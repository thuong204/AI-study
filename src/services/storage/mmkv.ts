import { Platform } from 'react-native';
import { createMMKV, type MMKV } from 'react-native-mmkv';

let instance: MMKV | null = null;

/** True when DOM/JSI storage is safe to access (not during SSR). */
export function isStorageAvailable(): boolean {
  if (Platform.OS !== 'web') return true;
  return (
    typeof window !== 'undefined' && window.document?.createElement != null
  );
}

function getMMKV(): MMKV | null {
  if (!isStorageAvailable()) return null;
  instance ??= createMMKV({ id: 'ai-study-storage' });
  return instance;
}

/**
 * Fast, synchronous key-value storage backed by MMKV.
 * Use for non-sensitive app state (preferences, cache, flags).
 * For secrets/tokens use `secure-store.ts` instead.
 *
 * Access is lazy and client-only so Expo Router SSR/web does not throw.
 * Note: native MMKV requires a dev/production build (not Expo Go).
 */
export const storage = {
  set(key: string, value: string | number | boolean): void {
    getMMKV()?.set(key, value);
  },

  getString(key: string): string | undefined {
    return getMMKV()?.getString(key);
  },

  getNumber(key: string): number | undefined {
    return getMMKV()?.getNumber(key);
  },

  getBoolean(key: string): boolean | undefined {
    return getMMKV()?.getBoolean(key);
  },

  setObject<T>(key: string, value: T): void {
    getMMKV()?.set(key, JSON.stringify(value));
  },

  getObject<T>(key: string): T | null {
    const raw = getMMKV()?.getString(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  delete(key: string): void {
    getMMKV()?.remove(key);
  },

  clearAll(): void {
    getMMKV()?.clearAll();
  },

  contains(key: string): boolean {
    return getMMKV()?.contains(key) ?? false;
  },
} as const;

/** Well-known storage keys to avoid magic strings. */
export const STORAGE_KEYS = {
  themePreference: 'theme.preference',
  language: 'app.language',
  onboardingComplete: 'app.onboardingComplete',
  cachedUser: 'auth.cachedUser',
} as const;
