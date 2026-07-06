import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Header, Screen } from '@/components/common';
import { EmptyState, Skeleton } from '@/components/ui';
import type { Quiz } from '@/types';

import { QuizCard } from '../components/QuizCard';
import { QuizPlayer } from '../components/QuizPlayer';
import { useQuizzes } from '../hooks/useQuizzes';

export function QuizScreen() {
  const { t } = useTranslation();
  const { data: quizzes, isLoading } = useQuizzes();
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);

  if (activeQuiz) {
    return (
      <Screen>
        <Header
          title={activeQuiz.title}
          showBack
          onBack={() => setActiveQuiz(null)}
        />
        <QuizPlayer quiz={activeQuiz} onClose={() => setActiveQuiz(null)} />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Header title={t('quiz.title')} />

      {isLoading ? (
        <View className="mt-2 gap-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={80} />
          ))}
        </View>
      ) : !quizzes?.length ? (
        <EmptyState
          icon="help-circle-outline"
          title="No quizzes yet"
          description="Quizzes generated from your studies will appear here."
        />
      ) : (
        <View className="mt-2">
          {quizzes.map((quiz, index) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              index={index}
              onPress={() => setActiveQuiz(quiz)}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}
