import { env } from '@/lib/env';
import { ENDPOINTS, request } from '@/services/api';
import { mockResponse } from '@/services/api/mock';
import { mockCards, mockDecks } from '@/services/mock/seed';
import type { Flashcard, FlashcardDeck } from '@/types';

export async function getDecks(): Promise<FlashcardDeck[]> {
  if (env.ENABLE_MOCK_API) return mockResponse(mockDecks);
  return request<FlashcardDeck[]>({
    method: 'GET',
    url: ENDPOINTS.flashcards.decks,
  });
}

export async function getCards(deckId: string): Promise<Flashcard[]> {
  if (env.ENABLE_MOCK_API) {
    return mockResponse(mockCards.filter((c) => c.deckId === deckId));
  }
  return request<Flashcard[]>({
    method: 'GET',
    url: ENDPOINTS.flashcards.cards(deckId),
  });
}
