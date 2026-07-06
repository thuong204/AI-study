/**
 * Typed, validated access to public environment variables.
 * Only `EXPO_PUBLIC_*` vars are available in the app bundle at runtime.
 */
import { z } from 'zod';

const envSchema = z.object({
  APP_NAME: z.string().default('AI Study'),
  ENV: z.enum(['development', 'staging', 'production']).default('development'),
  API_URL: z.string().url().default('https://api.example.com'),
  ENABLE_MOCK_API: z
    .string()
    .optional()
    .transform((v) => v !== 'false'),
  SENTRY_DSN: z.string().optional().default(''),
});

const parsed = envSchema.safeParse({
  APP_NAME: process.env.EXPO_PUBLIC_APP_NAME,
  ENV: process.env.EXPO_PUBLIC_ENV,
  API_URL: process.env.EXPO_PUBLIC_API_URL,
  ENABLE_MOCK_API: process.env.EXPO_PUBLIC_ENABLE_MOCK_API,
  SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
});

if (!parsed.success) {
  console.warn('[env] Invalid environment configuration:', parsed.error.issues);
}

export const env = parsed.success ? parsed.data : envSchema.parse({}); // fall back to safe defaults

export const isDev = env.ENV === 'development';
export const isProd = env.ENV === 'production';
