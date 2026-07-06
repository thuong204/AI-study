import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/lib/theme';
import { useSettingsStore, type ThemePreference } from '@/lib/store';
import { cn } from '@/utils';

const options: {
  value: ThemePreference;
  icon: keyof typeof Ionicons.glyphMap;
  labelKey: 'profile.themeSystem' | 'profile.themeLight' | 'profile.themeDark';
}[] = [
  {
    value: 'system',
    icon: 'phone-portrait-outline',
    labelKey: 'profile.themeSystem',
  },
  { value: 'light', icon: 'sunny-outline', labelKey: 'profile.themeLight' },
  { value: 'dark', icon: 'moon-outline', labelKey: 'profile.themeDark' },
];

/** Segmented control for choosing the app theme preference. */
export function ThemeSelector() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const preference = useSettingsStore((s) => s.themePreference);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);

  return (
    <View className="flex-row rounded-2xl bg-surface-alt p-1">
      {options.map((option) => {
        const active = preference === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => setThemePreference(option.value)}
            className={cn(
              'flex-1 flex-row items-center justify-center gap-1.5 rounded-xl py-2.5',
              active && 'bg-card',
            )}
          >
            <Ionicons
              name={option.icon}
              size={16}
              color={active ? colors.primary : colors.muted}
            />
            <Text
              variant="caption"
              weight="semibold"
              color={active ? 'primary' : 'muted'}
            >
              {t(option.labelKey)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
