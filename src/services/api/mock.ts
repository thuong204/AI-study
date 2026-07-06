/** Helpers for the mock API layer used until a real backend is wired up. */
export function mockDelay(ms = 700): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockResponse<T>(data: T, ms?: number): Promise<T> {
  await mockDelay(ms);
  return data;
}
