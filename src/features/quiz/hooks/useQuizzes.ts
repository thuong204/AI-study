import { useQuery } from '@tanstack/react-query';

import { getQuizzes } from '../api';

export function useQuizzes() {
  return useQuery({ queryKey: ['quizzes'], queryFn: getQuizzes });
}
