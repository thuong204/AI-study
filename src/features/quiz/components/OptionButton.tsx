import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { usePressScale } from '@/hooks/usePressScale';
import type { QuizOption } from '@/types';
import { cn } from '@/utils';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface OptionButtonProps {
  option: QuizOption;
  answered: boolean;
  selected: boolean;
  isCorrect: boolean;
  onPress: () => void;
}

/** Selectable quiz answer that reveals correct/incorrect state once answered. */
export function OptionButton({
  option,
  answered,
  selected,
  isCorrect,
  onPress,
}: OptionButtonProps) {
  const { onPressIn, onPressOut, animatedStyle } = usePressScale(0.98);

  const showCorrect = answered && isCorrect;
  const showWrong = answered && selected && !isCorrect;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={answered}
      style={animatedStyle}
      className={cn(
        'mb-3 flex-row items-center justify-between rounded-2xl border p-4',
        !answered && 'border-border bg-surface',
        showCorrect && 'border-success bg-success/10',
        showWrong && 'border-danger bg-danger/10',
        answered &&
          !showCorrect &&
          !showWrong &&
          'border-border bg-surface opacity-60',
      )}
    >
      <Text
        weight="medium"
        className="flex-1"
        color={showCorrect ? 'success' : showWrong ? 'danger' : 'default'}
      >
        {option.text}
      </Text>
      {showCorrect && (
        <Ionicons name="checkmark-circle" size={22} color="#22C55E" />
      )}
      {showWrong && <Ionicons name="close-circle" size={22} color="#EF4444" />}
      {!answered && (
        <View className="h-5 w-5 rounded-full border-2 border-border" />
      )}
    </AnimatedPressable>
  );
}
