import { Ionicons } from '@expo/vector-icons';
import { Pressable, type PressableProps } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '@/hooks/usePressScale';
import { useTheme } from '@/lib/theme';
import { cn } from '@/utils';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface IconButtonProps extends Omit<PressableProps, 'children'> {
  icon: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  variant?: 'plain' | 'surface';
}

/** Circular, animated icon-only button. */
export function IconButton({
  icon,
  size = 22,
  color,
  variant = 'surface',
  className,
  ...props
}: IconButtonProps) {
  const { colors } = useTheme();
  const { onPressIn, onPressOut, animatedStyle } = usePressScale(0.9);

  return (
    <AnimatedPressable
      accessibilityRole="button"
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={animatedStyle}
      hitSlop={8}
      className={cn(
        'h-10 w-10 items-center justify-center rounded-full',
        variant === 'surface' && 'bg-surface-alt',
        className,
      )}
      {...props}
    >
      <Ionicons name={icon} size={size} color={color ?? colors.foreground} />
    </AnimatedPressable>
  );
}
