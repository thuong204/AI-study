import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Screen, Section } from '@/components/common';
import { Avatar, Card, ProgressBar, Text } from '@/components/ui';
import { ROUTES } from '@/constants';
import { useAuthStore } from '@/lib/store';

import { QuickActionCard } from '../components/QuickActionCard';

const quickActions = [
  {
    icon: 'scan-outline',
    key: 'scan',
    color: '#6366F1',
    route: ROUTES.scanner,
  },
  {
    icon: 'chatbubbles-outline',
    key: 'chat',
    color: '#EC4899',
    route: ROUTES.aiChat,
  },
  {
    icon: 'albums-outline',
    key: 'flashcards',
    color: '#22C55E',
    route: ROUTES.flashcards,
  },
  {
    icon: 'help-circle-outline',
    key: 'quiz',
    color: '#F59E0B',
    route: ROUTES.quiz,
  },
] as const;

export function HomeScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const name = user?.fullName?.split(' ')[0] ?? 'there';

  return (
    <Screen scroll>
      <Animated.View
        entering={FadeIn.duration(400)}
        className="flex-row items-center justify-between pt-2"
      >
        <View>
          <Text color="muted">{t('home.subtitle')}</Text>
          <Text variant="title">{t('home.greeting', { name })}</Text>
        </View>
        <Pressable onPress={() => router.push(ROUTES.profile)}>
          <Avatar name={user?.fullName ?? 'AI Study'} uri={user?.avatarUrl} />
        </Pressable>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(120).springify()}
        className="mt-6"
      >
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 24 }}
        >
          <View className="p-5">
            <View className="flex-row items-center justify-between">
              <Text className="text-white/80">{t('home.dailyGoal')}</Text>
              <View className="flex-row items-center gap-1 rounded-full bg-white/20 px-2.5 py-1">
                <Ionicons name="flame" size={14} color="#fff" />
                <Text
                  variant="caption"
                  className="text-white"
                  weight="semibold"
                >
                  {t('home.streak', { count: 7 })}
                </Text>
              </View>
            </View>
            <Text className="mt-2 text-white" variant="heading" weight="bold">
              45 / 60 min
            </Text>
            <ProgressBar
              progress={0.75}
              className="mt-4 bg-white/25"
              fillClassName="bg-white"
            />
          </View>
        </LinearGradient>
      </Animated.View>

      <Section title={t('home.quickActions')}>
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={action.key}
              icon={action.icon}
              label={t(`home.${action.key}`)}
              color={action.color}
              index={index}
              onPress={() => router.push(action.route)}
            />
          ))}
        </View>
      </Section>

      <Section
        title={t('home.continueLearning')}
        actionLabel={t('common.seeAll')}
        onAction={() => router.push(ROUTES.flashcards)}
      >
        <Card onPress={() => router.push(ROUTES.flashcards)}>
          <View className="flex-row items-center gap-4">
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary/15">
              <Ionicons name="albums" size={26} color="#6366F1" />
            </View>
            <View className="flex-1">
              <Text weight="semibold">Algebra Basics</Text>
              <Text color="muted" variant="caption" className="mb-2">
                16 / 24 mastered
              </Text>
              <ProgressBar progress={16 / 24} height={6} />
            </View>
          </View>
        </Card>
      </Section>
    </Screen>
  );
}
