import { Pressable } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { shadows } from '@/constants';
import { Text } from '@/components/ui';

export interface FlipCardProps {
  front: string;
  back: string;
  hint?: string;
}

/** Tap-to-flip flashcard with a 3D rotateY animation. */
export function FlipCard({ front, back, hint }: FlipCardProps) {
  const rotation = useSharedValue(0);

  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(rotation.value, [0, 1], [0, 180])}deg` },
    ],
    backfaceVisibility: 'hidden',
  }));

  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(rotation.value, [0, 1], [180, 360])}deg` },
    ],
    backfaceVisibility: 'hidden',
  }));

  const flip = () => {
    rotation.value = withTiming(rotation.value === 0 ? 1 : 0, {
      duration: 450,
    });
  };

  return (
    <Pressable onPress={flip} className="aspect-[4/3] w-full">
      <Animated.View
        style={[frontStyle, shadows.md]}
        className="absolute h-full w-full items-center justify-center rounded-3xl bg-primary p-6"
      >
        <Text className="text-center text-2xl text-white" weight="semibold">
          {front}
        </Text>
        {hint && (
          <Text className="absolute bottom-4 text-white/60" variant="caption">
            {hint}
          </Text>
        )}
      </Animated.View>

      <Animated.View
        style={[backStyle, shadows.md]}
        className="absolute h-full w-full items-center justify-center rounded-3xl bg-card p-6"
      >
        <Text className="text-center text-xl" weight="medium">
          {back}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
