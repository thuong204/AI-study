import Animated, { FadeInDown } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import type { ChatMessage } from '@/types';
import { cn } from '@/utils';

/** Chat bubble that adapts alignment/color to the message role. */
export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  return (
    <Animated.View
      entering={FadeInDown.springify().damping(18)}
      className={cn('mb-3 max-w-[82%]', isUser ? 'self-end' : 'self-start')}
    >
      <Animated.View
        className={cn(
          'rounded-3xl px-4 py-3',
          isUser ? 'rounded-br-lg bg-primary' : 'rounded-bl-lg bg-surface-alt',
        )}
      >
        <Text className={isUser ? 'text-white' : 'text-foreground'}>
          {message.content}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
