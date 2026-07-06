import { Image } from 'expo-image';
import { View } from 'react-native';

import { cn, getInitials } from '@/utils';

import { Text } from './Text';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  name: string;
  uri?: string | null;
  size?: AvatarSize;
  className?: string;
}

const sizeMap: Record<AvatarSize, { box: string; text: string; px: number }> = {
  sm: { box: 'h-9 w-9', text: 'text-xs', px: 36 },
  md: { box: 'h-12 w-12', text: 'text-base', px: 48 },
  lg: { box: 'h-16 w-16', text: 'text-xl', px: 64 },
  xl: { box: 'h-24 w-24', text: 'text-3xl', px: 96 },
};

/** Circular avatar that falls back to initials when no image is available. */
export function Avatar({ name, uri, size = 'md', className }: AvatarProps) {
  const dims = sizeMap[size];

  return (
    <View
      className={cn(
        'items-center justify-center overflow-hidden rounded-full bg-primary/15',
        dims.box,
        className,
      )}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: dims.px, height: dims.px }}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <Text color="primary" weight="semibold" className={dims.text}>
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
}
