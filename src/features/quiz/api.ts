import { env } from '@/lib/env';
import { ENDPOINTS, request } from '@/services/api';
import { mockResponse } from '@/services/api/mock';
import { mockQuizzes } from '@/services/mock/seed';
import type { Quiz } from '@/types';

export async function getQuizzes(): Promise<Quiz[]> {
  if (env.ENABLE_MOCK_API) return mockResponse(mockQuizzes);
  return request<Quiz[]>({ method: 'GET', url: ENDPOINTS.quiz.list });
}

export async function getQuiz(id: string): Promise<Quiz | undefined> {
  if (env.ENABLE_MOCK_API) {
    return mockResponse(mockQuizzes.find((q) => q.id === id));
  }
  return request<Quiz>({ method: 'GET', url: ENDPOINTS.quiz.detail(id) });
}
