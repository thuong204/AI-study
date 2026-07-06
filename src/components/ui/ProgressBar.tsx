import { useEffect } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { timingConfig } from '@/constants';
import { clamp, cn } from '@/utils';

export interface ProgressBarProps extends ViewProps {
  /** Progress value from 0 to 1. */
  progress: number;
  height?: number;
  trackClassName?: string;
  fillClassName?: string;
}

/** Animated horizontal progress indicator. */
export function ProgressBar({
  progress,
  height = 8,
  trackClassName,
  fillClassName,
  className,
  ...props
}: ProgressBarProps) {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(clamp(progress, 0, 1), timingConfig.slow);
  }, [progress, width]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
  }));

  return (
    <View
      style={{ height }}
      className={cn(
        'w-full overflow-hidden rounded-full bg-surface-alt',
        trackClassName,
        className,
      )}
      {...props}
    >
      <Animated.View
        style={animatedStyle}
        className={cn('h-full rounded-full bg-primary', fillClassName)}
      />
    </View>
  );
}
