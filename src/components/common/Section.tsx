import type { PropsWithChildren, ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/utils';

import { Text } from '../ui';

export interface SectionProps extends PropsWithChildren {
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
  right?: ReactNode;
  className?: string;
}

export function Section({
  title,
  actionLabel,
  onAction,
  right,
  className,
  children,
}: SectionProps) {
  return (
    <View className={cn('mt-7', className)}>
      {(title || right || actionLabel) && (
        <View className="mb-4 flex-row items-end justify-between">
          {title && (
            <Text variant="heading" className="text-[20px]">
              {title}
            </Text>
          )}
          {right}
          {actionLabel && onAction && (
            <Pressable
              hitSlop={8}
              onPress={onAction}
              className="rounded-full bg-primary/10 px-3 py-1"
            >
              <Text color="primary" weight="semibold" variant="caption">
                {actionLabel}
              </Text>
            </Pressable>
          )}
        </View>
      )}
      {children}
    </View>
  );
}
