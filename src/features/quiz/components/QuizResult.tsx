import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { Button, Text } from '@/components/ui';
import { percentage } from '@/utils';

export interface QuizResultProps {
  score: number;
  total: number;
  onRetake: () => void;
  onClose: () => void;
}

export function QuizResult({
  score,
  total,
  onRetake,
  onClose,
}: QuizResultProps) {
  const { t } = useTranslation();
  const pct = percentage(score, total);
  const passed = pct >= 60;

  return (
    <View className="flex-1 items-center justify-center px-6">
      <Animated.View
        entering={ZoomIn.springify().damping(14)}
        className="h-28 w-28 items-center justify-center rounded-full bg-primary/15"
      >
        <Ionicons
          name={passed ? 'trophy' : 'ribbon'}
          size={56}
          color="#6366F1"
        />
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(150)}
        className="mt-6 items-center"
      >
        <Text color="muted">{t('quiz.result')}</Text>
        <Text variant="display" weight="bold">
          {score}/{total}
        </Text>
        <Text color="primary" variant="subheading" weight="semibold">
          {pct}%
        </Text>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(300)}
        className="mt-10 w-full gap-3"
      >
        <Button label={t('quiz.retake')} icon="refresh" onPress={onRetake} />
        <Button
          label={t('common.continue')}
          variant="secondary"
          onPress={onClose}
        />
      </Animated.View>
    </View>
  );
}
