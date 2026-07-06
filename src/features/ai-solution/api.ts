import { env } from '@/lib/env';
import { ENDPOINTS, request } from '@/services/api';
import { mockResponse } from '@/services/api/mock';
import { mockSolution } from '@/services/mock/seed';
import type { AiSolution } from '@/types';

export interface SolveParams {
  problem?: string;
  imageUri?: string;
}

/** Requests a step-by-step AI solution for a scanned/typed problem. */
export async function solveProblem(params: SolveParams): Promise<AiSolution> {
  if (env.ENABLE_MOCK_API) {
    return mockResponse(mockSolution, 1400);
  }
  return request<AiSolution>({
    method: 'POST',
    url: ENDPOINTS.ai.solve,
    data: params,
  });
}
