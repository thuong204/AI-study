import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { useTheme } from '@/lib/theme';
import { cn } from '@/utils';

import { Text } from '../ui';

export interface ListRowProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  showChevron?: boolean;
  onPress?: () => void;
  destructive?: boolean;
  className?: string;
}

/** Settings/menu row with leading icon, text, and trailing slot/chevron. */
export function ListRow({
  icon,
  iconColor,
  title,
  subtitle,
  right,
  showChevron = false,
  onPress,
  destructive = false,
  className,
}: ListRowProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      className={cn('flex-row items-center gap-3 py-3', className)}
    >
      {icon && (
        <View
          className="h-9 w-9 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${iconColor ?? colors.primary}1A` }}
        >
          <Ionicons
            name={icon}
            size={19}
            color={destructive ? colors.danger : (iconColor ?? colors.primary)}
          />
        </View>
      )}

      <View className="flex-1">
        <Text weight="medium" color={destructive ? 'danger' : 'default'}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption" color="muted">
            {subtitle}
          </Text>
        )}
      </View>

      {right}
      {showChevron && (
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      )}
    </Pressable>
  );
}
