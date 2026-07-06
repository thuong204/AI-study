import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { shadows, springConfig } from '@/constants';
import { useTheme } from '@/lib/theme';

import { Text } from '../ui';

const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
  home: 'home',
  flashcards: 'albums',
  quiz: 'help-circle',
  progress: 'stats-chart',
  profile: 'person',
};

function TabItem({
  focused,
  label,
  icon,
  onPress,
}: {
  focused: boolean;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const scale = useSharedValue(focused ? 1 : 0);
  scale.value = withSpring(focused ? 1 : 0, springConfig.gentle);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: 0.12 + scale.value * 0.88,
    transform: [{ scale: 0.92 + scale.value * 0.08 }],
  }));

  return (
    <Pressable
      onPress={onPress}
      className="relative flex-1 items-center justify-center py-2"
    >
      {focused && (
        <Animated.View
          style={pillStyle}
          className="absolute inset-x-1 inset-y-0.5 rounded-2xl bg-primary"
        />
      )}
      <Ionicons
        name={
          focused ? icon : (`${icon}-outline` as keyof typeof Ionicons.glyphMap)
        }
        size={22}
        color={focused ? colors.primary : colors.muted}
      />
      <Text
        variant="caption"
        weight={focused ? 'semibold' : 'medium'}
        color={focused ? 'primary' : 'muted'}
        className="mt-0.5 text-[10px]"
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

interface TabRoute {
  key: string;
  name: string;
}

interface TabPressEvent {
  defaultPrevented: boolean;
}

export interface TabBarProps {
  state: { index: number; routes: TabRoute[] };
  descriptors: Record<string, { options: { title?: string } }>;
  navigation: {
    emit: (event: {
      type: 'tabPress';
      target: string;
      canPreventDefault: true;
    }) => TabPressEvent;
    navigate: (name: string) => void;
  };
}

/** Floating pill tab bar — iOS-inspired. */
export function TabBar({ state, descriptors, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute bottom-0 left-0 right-0 px-4"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View
        style={shadows.md}
        className="flex-row rounded-[28px] border border-border/60 bg-surface/95 px-1 py-1.5"
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.title === 'string' ? options.title : route.name;
          const focused = state.index === index;

          const onPress = () => {
            void Haptics.selectionAsync();
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabItem
              key={route.key}
              focused={focused}
              label={label}
              icon={icons[route.name] ?? 'ellipse'}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
}
