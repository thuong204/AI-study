import { palette } from './colors';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  card: string;
  border: string;
  foreground: string;
  muted: string;
  primary: string;
  primarySoft: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
}

export const lightColors: ThemeColors = {
  background: '#F5F5FA',
  surface: '#FFFFFF',
  surfaceAlt: '#F0F0F7',
  card: '#FFFFFF',
  border: '#E4E4EB',
  foreground: '#0F0F14',
  muted: '#787884',
  primary: palette.primary[500],
  primarySoft: palette.primary[50],
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,
  info: palette.info,
};

export const darkColors: ThemeColors = {
  background: '#08080C',
  surface: '#16161C',
  surfaceAlt: '#1E1E26',
  card: '#1A1A22',
  border: '#30303A',
  foreground: '#F8F8FC',
  muted: '#9494A0',
  primary: palette.primary[400],
  primarySoft: '#1E1B4B',
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,
  info: palette.info,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const;

/** iOS-style layered shadow presets. */
export const shadows = {
  sm: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  lg: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 32,
    elevation: 14,
  },
  glow: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;

export const gradients = {
  primary: ['#6366F1', '#7C3AED', '#8B5CF6'] as const,
  primarySoft: ['#818CF8', '#6366F1'] as const,
  sunset: ['#6366F1', '#EC4899'] as const,
  mesh: ['#6366F1', '#8B5CF6', '#A855F7', '#6366F1'] as const,
} as const;

export const themes = {
  light: lightColors,
  dark: darkColors,
} as const;

export type ColorSchemeName = keyof typeof themes;
