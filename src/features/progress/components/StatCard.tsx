import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card, Text } from '@/components/ui';
import type { ProgressStat } from '@/types';

export function StatCard({
  stat,
  index = 0,
}: {
  stat: ProgressStat;
  index?: number;
}) {
  const positive = (stat.deltaPercent ?? 0) >= 0;

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70)
        .springify()
        .damping(16)}
      className="w-[48%]"
    >
      <Card className="mb-3">
        <Text color="muted" variant="caption">
          {stat.label}
        </Text>
        <Text variant="heading" weight="bold" className="mt-1">
          {stat.value}
          {stat.unit ? (
            <Text color="muted" variant="body">{` ${stat.unit}`}</Text>
          ) : null}
        </Text>
        {stat.deltaPercent !== undefined && (
          <View className="mt-2 flex-row items-center gap-1">
            <Ionicons
              name={positive ? 'trending-up' : 'trending-down'}
              size={14}
              color={positive ? '#22C55E' : '#EF4444'}
            />
            <Text
              variant="caption"
              color={positive ? 'success' : 'danger'}
              weight="semibold"
            >
              {Math.abs(stat.deltaPercent)}%
            </Text>
          </View>
        )}
      </Card>
    </Animated.View>
  );
}
