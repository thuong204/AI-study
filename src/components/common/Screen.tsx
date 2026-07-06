import type { PropsWithChildren } from 'react';
import { ScrollView, View, type ScrollViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { cn } from '@/utils';

import { AmbientBackground } from './AmbientBackground';

export interface ScreenProps extends PropsWithChildren {
  scroll?: boolean;
  padded?: boolean;
  ambient?: boolean;
  edges?: readonly Edge[];
  className?: string;
  contentClassName?: string;
  contentContainerStyle?: ScrollViewProps['contentContainerStyle'];
}

/**
 * Standard screen wrapper with optional ambient background orbs.
 */
export function Screen({
  scroll = false,
  padded = true,
  ambient = true,
  edges = ['top'],
  className,
  contentClassName,
  contentContainerStyle,
  children,
}: ScreenProps) {
  const paddingClass = padded ? 'px-5' : '';

  return (
    <SafeAreaView
      edges={edges}
      className={cn('flex-1 bg-background', className)}
    >
      {ambient && <AmbientBackground />}
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={contentContainerStyle}
          className={cn('flex-1', paddingClass)}
          contentContainerClassName={cn('pb-28', contentClassName)}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={cn('flex-1', paddingClass, contentClassName)}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}
