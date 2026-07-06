import { Pressable, View } from 'react-native';

import { Badge, Text } from '@/components/ui';
import { cn } from '@/utils';

export interface PlanCardProps {
  title: string;
  price: string;
  period: string;
  badge?: string;
  selected: boolean;
  onPress: () => void;
}

export function PlanCard({
  title,
  price,
  period,
  badge,
  selected,
  onPress,
}: PlanCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'flex-row items-center justify-between rounded-2xl border-2 p-4',
        selected ? 'border-primary bg-primary/5' : 'border-border bg-surface',
      )}
    >
      <View className="flex-row items-center gap-3">
        <View
          className={cn(
            'h-6 w-6 items-center justify-center rounded-full border-2',
            selected ? 'border-primary bg-primary' : 'border-border',
          )}
        >
          {selected && <View className="h-2.5 w-2.5 rounded-full bg-white" />}
        </View>
        <View>
          <Text weight="semibold">{title}</Text>
          <Text color="muted" variant="caption">
            {price} / {period}
          </Text>
        </View>
      </View>
      {badge && <Badge label={badge} variant="success" />}
    </Pressable>
  );
}
