import { useQuery } from '@tanstack/react-query';

import { getProgressOverview } from '../api';

export function useProgress() {
  return useQuery({ queryKey: ['progress'], queryFn: getProgressOverview });
}
