import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, Layout } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { shadows } from '@/constants';
import {
  useToastStore,
  type Toast as ToastData,
  type ToastVariant,
} from '@/lib/store';

import { Text } from './Text';

const variantConfig: Record<
  ToastVariant,
  { icon: keyof typeof Ionicons.glyphMap; color: string }
> = {
  success: { icon: 'checkmark-circle', color: '#22C55E' },
  error: { icon: 'alert-circle', color: '#EF4444' },
  warning: { icon: 'warning', color: '#F59E0B' },
  info: { icon: 'information-circle', color: '#3B82F6' },
};

function ToastItem({ toast }: { toast: ToastData }) {
  const dismiss = useToastStore((s) => s.dismiss);
  const config = variantConfig[toast.variant];

  useEffect(() => {
    const timer = setTimeout(() => dismiss(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [dismiss, toast.id, toast.duration]);

  return (
    <Animated.View
      entering={FadeInUp.springify().damping(18)}
      exiting={FadeOutUp.duration(200)}
      layout={Layout.springify()}
      style={shadows.md}
      className="mb-2 flex-row items-center gap-3 rounded-2xl bg-card px-4 py-3"
    >
      <Ionicons name={config.icon} size={22} color={config.color} />
      <Text variant="callout" className="flex-1">
        {toast.message}
      </Text>
    </Animated.View>
  );
}

/** Global overlay that renders queued toasts. Mounted once in AppProviders. */
export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const insets = useSafeAreaInsets();

  if (!toasts.length) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{ top: insets.top + 8 }}
      className="absolute left-4 right-4 z-50"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </View>
  );
}
