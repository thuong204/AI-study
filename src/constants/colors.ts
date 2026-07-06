/**
 * Raw color palette. Prefer using semantic theme tokens (see `theme.ts`) in
 * components; this palette is the single source of truth for hex values.
 */
export const palette = {
  primary: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1',
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F7F7FA',
    100: '#F2F2F7',
    200: '#E5E5EA',
    300: '#D1D1D6',
    400: '#8A8A94',
    500: '#636366',
    600: '#48484A',
    700: '#2C2C2E',
    800: '#1C1C1E',
    900: '#111114',
    950: '#0A0A0C',
  },
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
} as const;

export type Palette = typeof palette;
