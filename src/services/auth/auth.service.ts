import { env } from '@/lib/env';
import type { AuthSession, LoginPayload, RegisterPayload, User } from '@/types';
import { createId } from '@/utils';

import { apiClient, ENDPOINTS, request, tokenStore } from '../api';
import { mockResponse } from '../api/mock';

/**
 * Auth service abstraction. Swap the mock implementation for Supabase/Firebase
 * (or a REST backend) without touching UI/hooks — they depend on this contract.
 */
export interface AuthService {
  login(payload: LoginPayload): Promise<AuthSession>;
  register(payload: RegisterPayload): Promise<AuthSession>;
  forgotPassword(email: string): Promise<void>;
  me(): Promise<User>;
  logout(): Promise<void>;
}

function buildMockSession(email: string, fullName?: string): AuthSession {
  const user: User = {
    id: createId('user'),
    email,
    fullName: fullName ?? email.split('@')[0],
    avatarUrl: null,
    isPremium: false,
    createdAt: new Date().toISOString(),
  };
  return {
    user,
    tokens: {
      accessToken: createId('access'),
      refreshToken: createId('refresh'),
    },
  };
}

const mockAuthService: AuthService = {
  async login({ email }) {
    const session = await mockResponse(buildMockSession(email));
    await tokenStore.save(session.tokens);
    return session;
  },
  async register({ email, fullName }) {
    const session = await mockResponse(buildMockSession(email, fullName));
    await tokenStore.save(session.tokens);
    return session;
  },
  async forgotPassword() {
    await mockResponse(undefined);
  },
  async me() {
    return mockResponse(buildMockSession('demo@aistudy.app').user);
  },
  async logout() {
    await tokenStore.clear();
  },
};

const httpAuthService: AuthService = {
  async login(payload) {
    const session = await request<AuthSession>({
      method: 'POST',
      url: ENDPOINTS.auth.login,
      data: payload,
    });
    await tokenStore.save(session.tokens);
    return session;
  },
  async register(payload) {
    const session = await request<AuthSession>({
      method: 'POST',
      url: ENDPOINTS.auth.register,
      data: payload,
    });
    await tokenStore.save(session.tokens);
    return session;
  },
  async forgotPassword(email) {
    await apiClient.post(ENDPOINTS.auth.forgotPassword, { email });
  },
  async me() {
    return request<User>({ method: 'GET', url: ENDPOINTS.auth.me });
  },
  async logout() {
    await tokenStore.clear();
  },
};

export const authService: AuthService = env.ENABLE_MOCK_API
  ? mockAuthService
  : httpAuthService;
