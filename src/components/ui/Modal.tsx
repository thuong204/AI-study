import { Ionicons } from '@expo/vector-icons';
import type { PropsWithChildren } from 'react';
import { Modal as RNModal, Pressable, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  ZoomIn,
  ZoomOut,
} from 'react-native-reanimated';

import { shadows } from '@/constants';
import { useTheme } from '@/lib/theme';
import { cn } from '@/utils';

import { Text } from './Text';

export interface ModalProps extends PropsWithChildren {
  visible: boolean;
  onClose: () => void;
  title?: string;
  dismissable?: boolean;
  className?: string;
}

/** Center-anchored modal with an animated backdrop + spring content. */
export function Modal({
  visible,
  onClose,
  title,
  dismissable = true,
  className,
  children,
}: ModalProps) {
  const { colors } = useTheme();

  return (
    <RNModal
      visible={visible}
      transparent
      statusBarTranslucent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View
        entering={FadeIn.duration(180)}
        exiting={FadeOut.duration(150)}
        className="flex-1 items-center justify-center bg-black/50 px-6"
      >
        <Pressable
          className="absolute inset-0"
          onPress={dismissable ? onClose : undefined}
        />

        <Animated.View
          entering={ZoomIn.springify().damping(18)}
          exiting={ZoomOut.duration(150)}
          style={shadows.lg}
          className={cn('w-full rounded-3xl bg-card p-5', className)}
        >
          {title && (
            <View className="mb-4 flex-row items-center justify-between">
              <Text variant="subheading">{title}</Text>
              {dismissable && (
                <Pressable hitSlop={8} onPress={onClose}>
                  <Ionicons name="close" size={24} color={colors.muted} />
                </Pressable>
              )}
            </View>
          )}
          {children}
        </Animated.View>
      </Animated.View>
    </RNModal>
  );
}
