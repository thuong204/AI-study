import { View } from 'react-native';

import { useTheme } from '@/lib/theme';

/** Soft gradient orbs for depth behind screen content. */
export function AmbientBackground() {
  const { isDark } = useTheme();

  return (
    <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
      <View
        className="absolute -right-16 -top-20 h-72 w-72 rounded-full opacity-30"
        style={{
          backgroundColor: isDark ? '#6366F1' : '#A5B4FC',
        }}
      />
      <View
        className="absolute -left-24 top-1/3 h-56 w-56 rounded-full opacity-20"
        style={{
          backgroundColor: isDark ? '#8B5CF6' : '#C7D2FE',
        }}
      />
      <View
        className="absolute -bottom-12 right-1/4 h-48 w-48 rounded-full opacity-15"
        style={{
          backgroundColor: isDark ? '#EC4899' : '#E0E7FF',
        }}
      />
    </View>
  );
}
