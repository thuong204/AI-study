import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { BottomSheet } from '@/components/ui';
import { Text } from '@/components/ui';
import { changeLanguage, supportedLanguages } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { useSettingsStore } from '@/lib/store';

/** Bottom sheet for switching the app language. Control via ref.present(). */
export const LanguageSheet = forwardRef<BottomSheetModal>(
  function LanguageSheet(_props, ref) {
    const { t } = useTranslation();
    const { colors } = useTheme();
    const language = useSettingsStore((s) => s.language);
    const setLanguage = useSettingsStore((s) => s.setLanguage);

    const handleSelect = (
      code: (typeof supportedLanguages)[number]['code'],
    ) => {
      setLanguage(code);
      void changeLanguage(code);
    };

    return (
      <BottomSheet ref={ref}>
        <Text variant="subheading" className="mb-4">
          {t('profile.language')}
        </Text>
        {supportedLanguages.map((lang) => {
          const active = language === lang.code;
          return (
            <Pressable
              key={lang.code}
              onPress={() => handleSelect(lang.code)}
              className="flex-row items-center justify-between py-4"
            >
              <Text weight={active ? 'semibold' : 'regular'}>{lang.label}</Text>
              {active && (
                <Ionicons name="checkmark" size={22} color={colors.primary} />
              )}
            </Pressable>
          );
        })}
        <View className="h-2" />
      </BottomSheet>
    );
  },
);
