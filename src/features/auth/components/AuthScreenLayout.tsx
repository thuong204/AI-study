import type { PropsWithChildren, ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Header, Screen } from '@/components/common';
import { Text } from '@/components/ui';

export interface AuthScreenLayoutProps extends PropsWithChildren {
  title: string;
  subtitle?: string;
  footer?: ReactNode;
}

export function AuthScreenLayout({
  title,
  subtitle,
  footer,
  children,
}: AuthScreenLayoutProps) {
  return (
    <Screen scroll ambient>
      <Header showBack />
      <Animated.View entering={FadeInDown.springify().damping(18)}>
        <View className="mt-6">
          <Text variant="title">{title}</Text>
          {subtitle && (
            <Text color="muted" className="mt-2 text-[16px] leading-relaxed">
              {subtitle}
            </Text>
          )}
        </View>
        <View className="mt-8 gap-5">{children}</View>
        {footer && <View className="mt-8">{footer}</View>}
      </Animated.View>
    </Screen>
  );
}
