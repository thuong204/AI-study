import { forwardRef } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';
import Animated from 'react-native-reanimated';

import { shadows } from '@/constants';
import { usePressScale } from '@/hooks/usePressScale';
import { cn } from '@/utils';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type CardVariant = 'elevated' | 'outlined' | 'filled' | 'glass';

export interface CardProps extends ViewProps {
  variant?: CardVariant;
  padded?: boolean;
  onPress?: () => void;
}

const variantStyles: Record<CardVariant, string> = {
  elevated: 'bg-card border border-border/50',
  outlined: 'bg-card border border-border',
  filled: 'bg-surface-alt',
  glass: 'bg-surface/80 border border-border/40',
};

export const Card = forwardRef<View, CardProps>(function Card(
  {
    variant = 'elevated',
    padded = true,
    onPress,
    className,
    children,
    ...props
  },
  ref,
) {
  const { onPressIn, onPressOut, animatedStyle } = usePressScale(0.98);
  const hasShadow = variant === 'elevated' || variant === 'glass';

  const classes = cn(
    'rounded-[20px]',
    variantStyles[variant],
    padded && 'p-5',
    className,
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[hasShadow ? shadows.sm : undefined, animatedStyle]}
        className={classes}
      >
        {children}
      </AnimatedPressable>
    );
  }

  return (
    <View
      ref={ref}
      style={hasShadow ? shadows.sm : undefined}
      className={classes}
      {...props}
    >
      {children}
    </View>
  );
});
