import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { shadows } from '@/constants';
import { usePressScale } from '@/hooks/usePressScale';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface QuickActionCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  colors: readonly [string, string];
  index?: number;
  onPress: () => void;
}

export function QuickActionCard({
  icon,
  label,
  subtitle,
  colors,
  index = 0,
  onPress,
}: QuickActionCardProps) {
  const { onPressIn, onPressOut, animatedStyle } = usePressScale(0.96);

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80)
        .springify()
        .damping(16)}
      className="mr-3 w-[140px]"
    >
      <AnimatedPressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[shadows.sm, animatedStyle]}
        className="overflow-hidden rounded-[20px]"
      >
        <LinearGradient
          colors={[colors[0], colors[1]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: 16, minHeight: 130 }}
        >
          <View className="h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
            <Ionicons name={icon} size={24} color="#fff" />
          </View>
          <Text className="mt-4 text-white" weight="semibold">
            {label}
          </Text>
          {subtitle && (
            <Text className="mt-1 text-[12px] text-white/70">{subtitle}</Text>
          )}
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
}
