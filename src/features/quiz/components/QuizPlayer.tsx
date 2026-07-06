import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';

import { Button, Card, ProgressBar, Text } from '@/components/ui';
import type { Quiz } from '@/types';

import { useQuizPlayer } from '../hooks/useQuizPlayer';
import { OptionButton } from './OptionButton';
import { QuizResult } from './QuizResult';

export interface QuizPlayerProps {
  quiz: Quiz;
  onClose: () => void;
}

export function QuizPlayer({ quiz, onClose }: QuizPlayerProps) {
  const { t } = useTranslation();
  const player = useQuizPlayer(quiz);

  if (player.finished) {
    return (
      <QuizResult
        score={player.score}
        total={player.total}
        onRetake={player.restart}
        onClose={onClose}
      />
    );
  }

  const { currentQuestion } = player;

  return (
    <View className="flex-1">
      <View className="mb-4">
        <Text color="muted" variant="caption" className="mb-2">
          {t('quiz.question', {
            current: player.currentIndex + 1,
            total: player.total,
          })}
        </Text>
        <ProgressBar progress={player.progress} />
      </View>

      <Animated.View
        key={currentQuestion.id}
        entering={FadeInRight.springify().damping(18)}
      >
        <Card variant="filled" className="mb-6">
          <Text variant="subheading">{currentQuestion.prompt}</Text>
        </Card>

        {currentQuestion.options.map((option) => (
          <OptionButton
            key={option.id}
            option={option}
            answered={player.answered}
            selected={player.selectedOptionId === option.id}
            isCorrect={option.id === currentQuestion.correctOptionId}
            onPress={() => player.select(option.id)}
          />
        ))}
      </Animated.View>

      {player.answered && currentQuestion.explanation && (
        <Animated.View entering={FadeIn}>
          <Card className="bg-info/10" variant="filled">
            <Text variant="label" color="primary">
              {t('quiz.reviewAnswer')}
            </Text>
            <Text className="mt-1">{currentQuestion.explanation}</Text>
          </Card>
        </Animated.View>
      )}

      <View className="mt-auto pt-4">
        <Button
          label={player.isLast ? t('quiz.finish') : t('quiz.next')}
          icon="arrow-forward"
          iconPosition="right"
          disabled={!player.answered}
          onPress={player.next}
        />
      </View>
    </View>
  );
}
