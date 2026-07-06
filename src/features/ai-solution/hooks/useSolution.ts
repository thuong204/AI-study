import { useQuery } from '@tanstack/react-query';

import { solveProblem, type SolveParams } from '../api';

/** Fetches (and caches) the AI solution for the given problem input. */
export function useSolution(params: SolveParams = {}) {
  return useQuery({
    queryKey: ['ai-solution', params],
    queryFn: () => solveProblem(params),
  });
}
