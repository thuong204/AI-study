import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Screen, Section } from '@/components/common';
import { Skeleton, Text } from '@/components/ui';

import { AchievementBadge } from '../components/AchievementBadge';
import { StatCard } from '../components/StatCard';
import { WeeklyChart } from '../components/WeeklyChart';
import { useProgress } from '../hooks/useProgress';

export function ProgressScreen() {
  const { t } = useTranslation();
  const { data, isLoading } = useProgress();

  if (isLoading || !data) {
    return (
      <Screen scroll>
        <Text variant="title" className="pt-2">
          {t('progress.title')}
        </Text>
        <View className="mt-6 gap-3">
          <Skeleton height={140} />
          <Skeleton height={100} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Text variant="title" className="pt-2">
        {t('progress.title')}
      </Text>

      <Section title={t('progress.thisWeek')} className="mt-4">
        <View className="flex-row flex-wrap justify-between">
          {data.stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </View>
      </Section>

      <Section title={t('progress.studyTime')}>
        <WeeklyChart data={data.activity} />
      </Section>

      <Section title={t('progress.achievements')}>
        <View className="flex-row flex-wrap justify-between gap-y-4">
          {data.achievements.map((achievement) => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </View>
      </Section>
    </Screen>
  );
}
