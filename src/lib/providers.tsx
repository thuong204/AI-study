import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClientProvider } from '@tanstack/react-query';
import { useEffect, type PropsWithChildren } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastViewport } from '@/components/ui';
import { useAuthStore, useSettingsStore } from '@/lib/store';

import { initI18n } from './i18n';
import { queryClient } from './query-client';
import { ThemeProvider } from './theme';

/**
 * Composes every app-wide provider in the correct order and performs one-time
 * bootstrapping (storage hydration + i18n init) on the client only.
 */
export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    useSettingsStore.getState().hydrate();
    useAuthStore.getState().hydrate();
    initI18n(useSettingsStore.getState().language);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider>
              <BottomSheetModalProvider>
                {children}
                <ToastViewport />
              </BottomSheetModalProvider>
            </ThemeProvider>
          </QueryClientProvider>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
