import { create } from 'zustand';

import { STORAGE_KEYS, storage } from '@/services/storage';
import type { AuthSession, User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  /** True once we've attempted to restore a persisted session. */
  hydrated: boolean;
  setSession: (session: AuthSession) => void;
  setUser: (user: User) => void;
  hydrate: () => void;
  clear: () => void;
}

/**
 * Global auth state. The non-sensitive user profile is cached in MMKV for
 * instant startup; tokens live in SecureStore (see services/api/token.ts).
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  hydrated: false,

  setSession: (session) => {
    storage.setObject(STORAGE_KEYS.cachedUser, session.user);
    set({ user: session.user, isAuthenticated: true });
  },

  setUser: (user) => {
    storage.setObject(STORAGE_KEYS.cachedUser, user);
    set({ user });
  },

  hydrate: () => {
    const cached = storage.getObject<User>(STORAGE_KEYS.cachedUser);
    set({
      user: cached,
      isAuthenticated: !!cached,
      hydrated: true,
    });
  },

  clear: () => {
    storage.delete(STORAGE_KEYS.cachedUser);
    set({ user: null, isAuthenticated: false });
  },
}));
