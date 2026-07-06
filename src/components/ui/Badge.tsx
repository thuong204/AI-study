import { View, type ViewProps } from 'react-native';

import { cn } from '@/utils';

import { Text } from './Text';

export type BadgeVariant =
  'primary' | 'neutral' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends ViewProps {
  label: string;
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, { bg: string; text: string }> = {
  primary: { bg: 'bg-primary/15', text: 'text-primary' },
  neutral: { bg: 'bg-surface-alt', text: 'text-muted' },
  success: { bg: 'bg-success/15', text: 'text-success' },
  warning: { bg: 'bg-warning/15', text: 'text-warning' },
  danger: { bg: 'bg-danger/15', text: 'text-danger' },
};

/** Compact status pill. */
export function Badge({
  label,
  variant = 'primary',
  className,
  ...props
}: BadgeProps) {
  const styles = variants[variant];
  return (
    <View
      className={cn(
        'self-start rounded-full px-2.5 py-1',
        styles.bg,
        className,
      )}
      {...props}
    >
      <Text variant="caption" weight="semibold" className={styles.text}>
        {label}
      </Text>
    </View>
  );
}
