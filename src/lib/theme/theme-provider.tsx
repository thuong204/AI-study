import { useColorScheme as useNativewindColorScheme } from 'nativewind';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type PropsWithChildren,
} from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { darkColors, lightColors, type ThemeColors } from '@/constants';
import { useSettingsStore } from '@/lib/store';

interface ThemeContextValue {
  colors: ThemeColors;
  scheme: 'light' | 'dark';
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Resolves the effective color scheme from the user's preference + system
 * setting, syncs it into NativeWind, and exposes JS color tokens via context.
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  const preference = useSettingsStore((s) => s.themePreference);
  const systemScheme = useSystemColorScheme();
  const { setColorScheme } = useNativewindColorScheme();

  const scheme: 'light' | 'dark' =
    preference === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : preference;

  useEffect(() => {
    setColorScheme(preference);
  }, [preference, setColorScheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      scheme,
      isDark: scheme === 'dark',
      colors: scheme === 'dark' ? darkColors : lightColors,
    }),
    [scheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
