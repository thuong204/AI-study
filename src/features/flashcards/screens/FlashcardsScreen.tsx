import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Header, Screen, Section } from '@/components/common';
import { EmptyState, Skeleton } from '@/components/ui';
import { ROUTES } from '@/constants';

import { DeckCard } from '../components/DeckCard';
import { FlipCard } from '../components/FlipCard';
import { useDecks } from '../hooks/useDecks';

export function FlashcardsScreen() {
  const { t } = useTranslation();
  const { data: decks, isLoading } = useDecks();

  return (
    <Screen scroll>
      <Header title={t('flashcards.title')} />

      <Section title="Today's card" className="mt-2">
        <FlipCard
          front="What is the quadratic formula?"
          back="x = (-b ± √(b² - 4ac)) / 2a"
          hint={t('flashcards.tapToFlip')}
        />
      </Section>

      <Section title={t('flashcards.decks')}>
        {isLoading ? (
          <View className="gap-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} height={80} />
            ))}
          </View>
        ) : !decks?.length ? (
          <EmptyState
            icon="albums-outline"
            title={t('flashcards.emptyTitle')}
            description={t('flashcards.emptyBody')}
          />
        ) : (
          decks.map((deck, index) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              index={index}
              onPress={() => router.push(ROUTES.quiz)}
            />
          ))
        )}
      </Section>
    </Screen>
  );
}
