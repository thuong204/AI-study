import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';

import { env } from '@/lib/env';
import type { ApiError } from '@/types';

import { tokenStore } from './token';

/**
 * Central Axios instance. Features should import `apiClient` (or the typed
 * `request` helper) rather than creating their own instances, keeping auth,
 * error handling and base config in one place (SOLID: single responsibility).
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.API_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the bearer token to every outgoing request.
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const tokens = await tokenStore.get();
    if (tokens?.accessToken) {
      config.headers.set('Authorization', `Bearer ${tokens.accessToken}`);
    }
    return config;
  },
);

// Normalize errors into a predictable `ApiError` shape.
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string }>) => {
    const normalized: ApiError = {
      status: error.response?.status ?? 0,
      message:
        error.response?.data?.message ??
        error.message ??
        'Unexpected network error',
      code: error.response?.data?.code,
    };
    return Promise.reject(normalized);
  },
);

/** Small typed wrapper so callers get `T` directly instead of AxiosResponse. */
export async function request<T>(
  config: Parameters<AxiosInstance['request']>[0],
): Promise<T> {
  const response = await apiClient.request<T>(config);
  return response.data;
}
