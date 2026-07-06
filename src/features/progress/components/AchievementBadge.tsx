import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/lib/theme';
import type { Achievement } from '@/types';
import { cn } from '@/utils';

export function AchievementBadge({
  achievement,
}: {
  achievement: Achievement;
}) {
  const { colors } = useTheme();

  return (
    <View className="w-[31%] items-center">
      <View
        className={cn(
          'h-16 w-16 items-center justify-center rounded-2xl',
          achievement.unlocked ? 'bg-primary/15' : 'bg-surface-alt',
        )}
      >
        <Ionicons
          name={achievement.icon as keyof typeof Ionicons.glyphMap}
          size={28}
          color={achievement.unlocked ? colors.primary : colors.muted}
        />
      </View>
      <Text
        variant="caption"
        center
        weight="medium"
        color={achievement.unlocked ? 'default' : 'muted'}
        className="mt-2"
        numberOfLines={1}
      >
        {achievement.title}
      </Text>
    </View>
  );
}
