import { useQuery } from '@tanstack/react-query';

import { getCards, getDecks } from '../api';

export function useDecks() {
  return useQuery({ queryKey: ['decks'], queryFn: getDecks });
}

export function useCards(deckId: string) {
  return useQuery({
    queryKey: ['cards', deckId],
    queryFn: () => getCards(deckId),
    enabled: !!deckId,
  });
}
