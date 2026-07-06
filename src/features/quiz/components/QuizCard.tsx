import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Badge, Card, Text } from '@/components/ui';
import { subjectMeta } from '@/services/mock/seed';
import type { Quiz } from '@/types';

const difficultyVariant = {
  easy: 'success',
  medium: 'warning',
  hard: 'danger',
} as const;

export interface QuizCardProps {
  quiz: Quiz;
  index?: number;
  onPress: () => void;
}

export function QuizCard({ quiz, index = 0, onPress }: QuizCardProps) {
  const meta = subjectMeta[quiz.subject];

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70)
        .springify()
        .damping(16)}
    >
      <Card onPress={onPress} className="mb-3">
        <View className="flex-row items-center gap-4">
          <View
            className="h-12 w-12 items-center justify-center rounded-2xl"
            style={{ backgroundColor: `${meta.color}1A` }}
          >
            <Ionicons
              name={meta.icon as keyof typeof Ionicons.glyphMap}
              size={24}
              color={meta.color}
            />
          </View>
          <View className="flex-1">
            <Text weight="semibold">{quiz.title}</Text>
            <Text color="muted" variant="caption">
              {quiz.questions.length} questions · {quiz.estimatedMinutes} min
            </Text>
          </View>
          <Badge
            label={quiz.difficulty}
            variant={difficultyVariant[quiz.difficulty]}
          />
        </View>
      </Card>
    </Animated.View>
  );
}
