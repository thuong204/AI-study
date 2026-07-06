import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card, ProgressBar, Text } from '@/components/ui';
import { subjectMeta } from '@/services/mock/seed';
import type { FlashcardDeck } from '@/types';
import { percentage } from '@/utils';

export interface DeckCardProps {
  deck: FlashcardDeck;
  index?: number;
  onPress: () => void;
}

export function DeckCard({ deck, index = 0, onPress }: DeckCardProps) {
  const meta = subjectMeta[deck.subject];
  const progress = deck.masteredCount / Math.max(deck.cardCount, 1);

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70)
        .springify()
        .damping(16)}
    >
      <Card onPress={onPress} className="mb-3">
        <View className="flex-row items-center gap-4">
          <View
            className="h-12 w-12 items-center justify-center rounded-2xl"
            style={{ backgroundColor: `${deck.color}1A` }}
          >
            <Ionicons
              name={meta.icon as keyof typeof Ionicons.glyphMap}
              size={24}
              color={deck.color}
            />
          </View>
          <View className="flex-1">
            <Text weight="semibold">{deck.title}</Text>
            <Text color="muted" variant="caption" className="mb-2">
              {deck.masteredCount}/{deck.cardCount} ·{' '}
              {percentage(deck.masteredCount, deck.cardCount)}%
            </Text>
            <ProgressBar progress={progress} height={6} />
          </View>
        </View>
      </Card>
    </Animated.View>
  );
}
