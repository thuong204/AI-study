import { Ionicons } from '@expo/vector-icons';
import { forwardRef, useState } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/lib/theme';
import { cn } from '@/utils';

import { Text } from './Text';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  secure?: boolean;
  containerClassName?: string;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    error,
    hint,
    icon,
    secure = false,
    containerClassName,
    className,
    onFocus,
    onBlur,
    ...props
  },
  ref,
) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secure);

  return (
    <View className={cn('w-full', containerClassName)}>
      {label && (
        <Text variant="callout" color="muted" className="mb-2.5">
          {label}
        </Text>
      )}

      <View
        className={cn(
          'flex-row items-center rounded-2xl bg-surface-alt px-4',
          focused && 'border-2 border-primary bg-surface',
          !focused && 'border border-transparent',
          error && 'border-2 border-danger',
        )}
      >
        {icon && (
          <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <Ionicons
              name={icon}
              size={18}
              color={focused ? colors.primary : colors.muted}
            />
          </View>
        )}

        <TextInput
          ref={ref}
          className="h-[52px] flex-1 text-[16px] text-foreground"
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />

        {secure && (
          <Pressable
            hitSlop={8}
            onPress={() => setHidden((v) => !v)}
            accessibilityRole="button"
          >
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>

      {(error || hint) && (
        <Text
          variant="caption"
          color={error ? 'danger' : 'muted'}
          className="mt-2"
        >
          {error ?? hint}
        </Text>
      )}
    </View>
  );
});
