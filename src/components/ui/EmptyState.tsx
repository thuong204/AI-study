import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { cn } from '@/utils';

import { Button } from './Button';
import { Text } from './Text';

export interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** Friendly placeholder for empty lists / zero states. */
export function EmptyState({
  icon = 'sparkles-outline',
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <Animated.View
      entering={FadeInDown.springify().damping(18)}
      className={cn('items-center justify-center px-8 py-12', className)}
    >
      <View className="mb-4 h-20 w-20 items-center justify-center rounded-full bg-primary/10">
        <Ionicons name={icon} size={36} color="#6366F1" />
      </View>
      <Text variant="subheading" center>
        {title}
      </Text>
      {description && (
        <Text color="muted" center className="mt-2 max-w-xs">
          {description}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button
          label={actionLabel}
          onPress={onAction}
          fullWidth={false}
          className="mt-6"
        />
      )}
    </Animated.View>
  );
}
