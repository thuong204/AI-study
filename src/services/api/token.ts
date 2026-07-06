import type { AuthTokens } from '@/types';

import { SECURE_KEYS, secureStorage } from '../storage';

/** Persistence helpers for auth tokens (encrypted at rest). */
export const tokenStore = {
  async get(): Promise<AuthTokens | null> {
    const [accessToken, refreshToken] = await Promise.all([
      secureStorage.get(SECURE_KEYS.accessToken),
      secureStorage.get(SECURE_KEYS.refreshToken),
    ]);
    if (!accessToken || !refreshToken) return null;
    return { accessToken, refreshToken };
  },

  async save(tokens: AuthTokens): Promise<void> {
    await Promise.all([
      secureStorage.set(SECURE_KEYS.accessToken, tokens.accessToken),
      secureStorage.set(SECURE_KEYS.refreshToken, tokens.refreshToken),
    ]);
  },

  async clear(): Promise<void> {
    await Promise.all([
      secureStorage.remove(SECURE_KEYS.accessToken),
      secureStorage.remove(SECURE_KEYS.refreshToken),
    ]);
  },
} as const;
