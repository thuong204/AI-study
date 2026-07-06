import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/utils';

import { Text } from '../ui';
import { IconButton } from './IconButton';

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  right?: ReactNode;
  className?: string;
}

/** Consistent screen header with optional back button and right slot. */
export function Header({
  title,
  subtitle,
  showBack = false,
  onBack,
  right,
  className,
}: HeaderProps) {
  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
  };

  return (
    <View
      className={cn('flex-row items-center justify-between py-3', className)}
    >
      <View className="flex-row items-center gap-3">
        {showBack && <IconButton icon="chevron-back" onPress={handleBack} />}
        {title && (
          <View>
            <Text variant="heading">{title}</Text>
            {subtitle && (
              <Text color="muted" variant="caption">
                {subtitle}
              </Text>
            )}
          </View>
        )}
      </View>
      {right}
    </View>
  );
}
