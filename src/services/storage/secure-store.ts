import * as SecureStore from 'expo-secure-store';

/**
 * Encrypted storage for sensitive values (auth tokens, secrets).
 * Backed by Keychain (iOS) / Keystore (Android).
 */
export const secureStorage = {
  async set(key: string, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value);
  },

  async get(key: string): Promise<string | null> {
    return SecureStore.getItemAsync(key);
  },

  async remove(key: string): Promise<void> {
    await SecureStore.deleteItemAsync(key);
  },
} as const;

export const SECURE_KEYS = {
  accessToken: 'auth.accessToken',
  refreshToken: 'auth.refreshToken',
} as const;
