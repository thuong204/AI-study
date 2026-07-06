import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { Card, Text } from '@/components/ui';
import type { StudyActivity } from '@/types';

const CHART_HEIGHT = 120;

function Bar({
  value,
  max,
  label,
  index,
}: {
  value: number;
  max: number;
  label: string;
  index: number;
}) {
  const height = useSharedValue(0);
  const target = max > 0 ? (value / max) * CHART_HEIGHT : 0;

  useEffect(() => {
    height.value = withDelay(index * 60, withTiming(target, { duration: 500 }));
  }, [height, index, target]);

  const animatedStyle = useAnimatedStyle(() => ({ height: height.value }));

  return (
    <View className="flex-1 items-center gap-2">
      <View className="flex-1 justify-end">
        <Animated.View
          style={animatedStyle}
          className="w-6 rounded-full bg-primary"
        />
      </View>
      <Text variant="caption" color="muted">
        {label}
      </Text>
    </View>
  );
}

export function WeeklyChart({ data }: { data: StudyActivity[] }) {
  const max = Math.max(...data.map((d) => d.minutes), 1);

  return (
    <Card>
      <View style={{ height: CHART_HEIGHT + 24 }} className="flex-row gap-2">
        {data.map((day, index) => (
          <Bar
            key={day.date}
            value={day.minutes}
            max={max}
            label={day.date}
            index={index}
          />
        ))}
      </View>
    </Card>
  );
}
