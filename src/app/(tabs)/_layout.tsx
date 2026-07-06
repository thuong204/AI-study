import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { TabBar } from '@/components/common';

export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="home" options={{ title: t('home.title') }} />
      <Tabs.Screen
        name="flashcards"
        options={{ title: t('flashcards.title') }}
      />
      <Tabs.Screen name="quiz" options={{ title: t('quiz.title') }} />
      <Tabs.Screen name="progress" options={{ title: t('progress.title') }} />
      <Tabs.Screen name="profile" options={{ title: t('profile.title') }} />
    </Tabs>
  );
}
