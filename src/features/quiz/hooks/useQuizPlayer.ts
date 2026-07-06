import { useMemo, useState } from 'react';

import type { Quiz } from '@/types';

interface PlayerState {
  currentIndex: number;
  selectedOptionId: string | null;
  answered: boolean;
  score: number;
  finished: boolean;
}

const initialState: PlayerState = {
  currentIndex: 0,
  selectedOptionId: null,
  answered: false,
  score: 0,
  finished: false,
};

/** Encapsulates quiz gameplay logic (selection, scoring, progression). */
export function useQuizPlayer(quiz: Quiz) {
  const [state, setState] = useState<PlayerState>(initialState);

  const currentQuestion = quiz.questions[state.currentIndex];
  const progress = useMemo(
    () =>
      (state.currentIndex + (state.answered ? 1 : 0)) / quiz.questions.length,
    [state.currentIndex, state.answered, quiz.questions.length],
  );

  const select = (optionId: string) => {
    if (state.answered) return;
    const isCorrect = optionId === currentQuestion.correctOptionId;
    setState((prev) => ({
      ...prev,
      selectedOptionId: optionId,
      answered: true,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const next = () => {
    setState((prev) => {
      const isLast = prev.currentIndex >= quiz.questions.length - 1;
      if (isLast) return { ...prev, finished: true };
      return {
        ...prev,
        currentIndex: prev.currentIndex + 1,
        selectedOptionId: null,
        answered: false,
      };
    });
  };

  const restart = () => setState(initialState);

  return {
    ...state,
    currentQuestion,
    total: quiz.questions.length,
    progress,
    isLast: state.currentIndex >= quiz.questions.length - 1,
    select,
    next,
    restart,
  };
}
