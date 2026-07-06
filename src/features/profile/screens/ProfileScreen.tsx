import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Divider, ListRow, Screen, Section } from '@/components/common';
import { Avatar, Badge, Button, Card, Modal, Text } from '@/components/ui';
import { ROUTES } from '@/constants';
import { supportedLanguages } from '@/lib/i18n';
import { useSettingsStore } from '@/lib/store';
import { useAuth } from '@/features/auth';

import { LanguageSheet } from '../components/LanguageSheet';
import { ThemeSelector } from '../components/ThemeSelector';

export function ProfileScreen() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const language = useSettingsStore((s) => s.language);
  const languageSheetRef = useRef<BottomSheetModal>(null);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const currentLanguage = supportedLanguages.find((l) => l.code === language);

  const handleLogout = async () => {
    setConfirmLogout(false);
    await logout();
    router.replace(ROUTES.welcome);
  };

  return (
    <Screen scroll>
      <Text variant="title" className="pt-2">
        {t('profile.title')}
      </Text>

      <Card className="mt-4 items-center" padded>
        <Avatar
          name={user?.fullName ?? 'AI Study'}
          uri={user?.avatarUrl}
          size="xl"
        />
        <Text variant="subheading" className="mt-3">
          {user?.fullName ?? 'Guest'}
        </Text>
        <Text color="muted">{user?.email ?? 'guest@aistudy.app'}</Text>
        {user?.isPremium && (
          <Badge label="Premium" variant="warning" className="mt-2" />
        )}
      </Card>

      {!user?.isPremium && (
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 20, marginTop: 16 }}
        >
          <View className="flex-row items-center justify-between p-4">
            <View className="flex-1 flex-row items-center gap-3">
              <Ionicons name="diamond" size={26} color="#fff" />
              <View className="flex-1">
                <Text className="text-white" weight="semibold">
                  {t('profile.upgrade')}
                </Text>
                <Text className="text-white/80" variant="caption">
                  {t('premium.subtitle')}
                </Text>
              </View>
            </View>
            <Button
              label={t('premium.subscribe')}
              size="sm"
              variant="secondary"
              fullWidth={false}
              className="bg-white"
              onPress={() => router.push(ROUTES.premium)}
            />
          </View>
        </LinearGradient>
      )}

      <Section title={t('profile.appearance')}>
        <ThemeSelector />
      </Section>

      <Section title={t('profile.settings')}>
        <Card padded={false} className="px-4">
          <ListRow
            icon="language-outline"
            title={t('profile.language')}
            subtitle={currentLanguage?.label}
            showChevron
            onPress={() => languageSheetRef.current?.present()}
          />
          <Divider />
          <ListRow
            icon="notifications-outline"
            title={t('profile.notifications')}
            showChevron
            onPress={() => {}}
          />
          <Divider />
          <ListRow
            icon="person-outline"
            title={t('profile.editProfile')}
            showChevron
            onPress={() => {}}
          />
        </Card>
      </Section>

      <Section title={t('profile.about')}>
        <Card padded={false} className="px-4">
          <ListRow
            icon="information-circle-outline"
            title={t('profile.version')}
            right={
              <Text color="muted">
                {Constants.expoConfig?.version ?? '1.0.0'}
              </Text>
            }
          />
          <Divider />
          <ListRow
            icon="log-out-outline"
            title={t('auth.logout')}
            destructive
            onPress={() => setConfirmLogout(true)}
          />
        </Card>
      </Section>

      <Modal
        visible={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        title={t('auth.logout')}
      >
        <Text color="muted">Are you sure you want to log out?</Text>
        <View className="mt-6 gap-3">
          <Button
            label={t('auth.logout')}
            variant="danger"
            onPress={handleLogout}
          />
          <Button
            label={t('common.cancel')}
            variant="secondary"
            onPress={() => setConfirmLogout(false)}
          />
        </View>
      </Modal>

      <LanguageSheet ref={languageSheetRef} />
    </Screen>
  );
}
