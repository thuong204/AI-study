import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { forwardRef } from 'react';
import {
  ActivityIndicator,
  Pressable,
  View,
  type PressableProps,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { gradients, shadows } from '@/constants';
import { usePressScale } from '@/hooks/usePressScale';
import { cn } from '@/utils';

import { Text } from './Text';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  haptic?: boolean;
  labelClassName?: string;
}

const containerVariants: Record<Exclude<ButtonVariant, 'primary'>, string> = {
  secondary: 'bg-surface border border-border',
  outline: 'bg-transparent border border-border',
  ghost: 'bg-transparent',
  danger: 'bg-danger',
};

const labelVariants: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-foreground',
  outline: 'text-foreground',
  ghost: 'text-primary',
  danger: 'text-white',
};

const sizeVariants: Record<ButtonSize, string> = {
  sm: 'h-11 px-5',
  md: 'h-[52px] px-6',
  lg: 'h-14 px-7',
};

const labelSize: Record<ButtonSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-[17px]',
};

const iconColor: Record<ButtonVariant, string> = {
  primary: '#FFFFFF',
  secondary: '#6366F1',
  outline: '#6366F1',
  ghost: '#6366F1',
  danger: '#FFFFFF',
};

export const Button = forwardRef<View, ButtonProps>(function Button(
  {
    label,
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth = true,
    icon,
    iconPosition = 'left',
    haptic = true,
    disabled,
    onPress,
    className,
    labelClassName,
    ...props
  },
  ref,
) {
  const { onPressIn, onPressOut, animatedStyle } = usePressScale(0.97);
  const isDisabled = disabled || loading;
  const isPrimary = variant === 'primary';

  const handlePress: PressableProps['onPress'] = (e) => {
    if (haptic) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.(e);
  };

  const content = loading ? (
    <ActivityIndicator
      color={variant === 'primary' || variant === 'danger' ? '#fff' : '#6366F1'}
    />
  ) : (
    <View className="flex-row items-center gap-2">
      {icon && iconPosition === 'left' && (
        <Ionicons name={icon} size={18} color={iconColor[variant]} />
      )}
      <Text
        weight="semibold"
        className={cn(labelVariants[variant], labelSize[size], labelClassName)}
      >
        {label}
      </Text>
      {icon && iconPosition === 'right' && (
        <Ionicons name={icon} size={18} color={iconColor[variant]} />
      )}
    </View>
  );

  if (isPrimary) {
    return (
      <AnimatedPressable
        ref={ref}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[shadows.glow, animatedStyle]}
        className={cn(
          'overflow-hidden rounded-2xl',
          sizeVariants[size],
          fullWidth && 'w-full',
          isDisabled && 'opacity-50',
          className,
        )}
        {...props}
      >
        <LinearGradient
          colors={[...gradients.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            flex: 1,
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
          }}
        >
          {content}
        </LinearGradient>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      ref={ref}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={animatedStyle}
      className={cn(
        'flex-row items-center justify-center rounded-2xl',
        sizeVariants[size],
        containerVariants[variant],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      {...props}
    >
      {content}
    </AnimatedPressable>
  );
});
