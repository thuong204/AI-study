import { env } from '@/lib/env';
import { ENDPOINTS, request } from '@/services/api';
import { mockResponse } from '@/services/api/mock';
import {
  mockAchievements,
  mockActivity,
  mockProgressStats,
} from '@/services/mock/seed';
import type { Achievement, ProgressStat, StudyActivity } from '@/types';

export interface ProgressOverview {
  stats: ProgressStat[];
  activity: StudyActivity[];
  achievements: Achievement[];
}

export async function getProgressOverview(): Promise<ProgressOverview> {
  if (env.ENABLE_MOCK_API) {
    return mockResponse({
      stats: mockProgressStats,
      activity: mockActivity,
      achievements: mockAchievements,
    });
  }
  return request<ProgressOverview>({
    method: 'GET',
    url: ENDPOINTS.progress.overview,
  });
}
