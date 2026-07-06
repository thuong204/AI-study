import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Pressable,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Text } from '@/components/ui';
import { gradients, shadows } from '@/constants';
import { ROUTES } from '@/constants';

type Slide = {
  key: string;
  icon: keyof typeof Ionicons.glyphMap;
  glyphs: (keyof typeof Ionicons.glyphMap)[];
  colors: readonly [string, string, ...string[]];
  title: string;
  desc: string;
};

export function WelcomeScreen() {
  const { t } = useTranslation();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);

  const slides: Slide[] = [
    {
      key: 'snap',
      icon: 'scan-outline',
      glyphs: ['document-text-outline', 'camera-outline', 'flash-outline'],
      colors: gradients.primary,
      title: t('auth.onboarding.snapTitle'),
      desc: t('auth.onboarding.snapDesc'),
    },
    {
      key: 'tutor',
      icon: 'sparkles-outline',
      glyphs: ['chatbubbles-outline', 'bulb-outline', 'help-circle-outline'],
      colors: gradients.mesh,
      title: t('auth.onboarding.tutorTitle'),
      desc: t('auth.onboarding.tutorDesc'),
    },
    {
      key: 'progress',
      icon: 'trophy-outline',
      glyphs: ['flame-outline', 'trending-up-outline', 'ribbon-outline'],
      colors: gradients.sunset,
      title: t('auth.onboarding.progressTitle'),
      desc: t('auth.onboarding.progressDesc'),
    },
  ];

  const isLast = index === slides.length - 1;

  const goToAuth = () => router.push(ROUTES.register);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width === 0) return;
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  const handleNext = () => {
    if (isLast) {
      goToAuth();
      return;
    }
    const next = index + 1;
    scrollRef.current?.scrollTo({ x: next * width, animated: true });
    setIndex(next);
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-background">
      <Animated.View
        entering={FadeIn.duration(500)}
        style={shadows.md}
        className="mx-4 mb-4 mt-2 flex-1 overflow-hidden rounded-[32px] border border-border/60 bg-surface"
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 pt-6">
          <Text variant="heading" weight="bold" className="text-primary">
            {t('auth.brand')}
          </Text>
          <Pressable hitSlop={12} onPress={goToAuth}>
            <Text color="muted" weight="medium" className="text-[15px]">
              {t('auth.skip')}
            </Text>
          </Pressable>
        </View>

        {/* Carousel */}
        <View
          className="flex-1"
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
          {width > 0 && (
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleScroll}
              scrollEventThrottle={16}
            >
              {slides.map((slide) => (
                <View key={slide.key} style={{ width }} className="px-6 pt-6">
                  {/* Illustration */}
                  <View
                    style={shadows.lg}
                    className="aspect-square w-full overflow-hidden rounded-[26px]"
                  >
                    <LinearGradient
                      colors={[...slide.colors]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{ flex: 1 }}
                    >
                      <View className="flex-1 items-center justify-center">
                        {/* decorative floating glyphs */}
                        <View className="absolute left-6 top-8 h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                          <Ionicons
                            name={slide.glyphs[0]}
                            size={20}
                            color="#fff"
                          />
                        </View>
                        <View className="absolute right-7 top-12 h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                          <Ionicons
                            name={slide.glyphs[1]}
                            size={16}
                            color="#fff"
                          />
                        </View>
                        <View className="absolute bottom-10 left-8 h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                          <Ionicons
                            name={slide.glyphs[2]}
                            size={16}
                            color="#fff"
                          />
                        </View>

                        {/* hero icon */}
                        <View className="h-24 w-24 items-center justify-center rounded-[30px] bg-white/20">
                          <Ionicons name={slide.icon} size={52} color="#fff" />
                        </View>
                      </View>

                      {/* status pill */}
                      <View
                        style={shadows.md}
                        className="absolute bottom-4 right-4 flex-row items-center gap-2 rounded-2xl bg-surface px-3.5 py-2.5"
                      >
                        <Ionicons name="sparkles" size={16} color="#6366F1" />
                        <Text
                          variant="caption"
                          weight="bold"
                          className="text-foreground"
                        >
                          {t('auth.solving')}
                        </Text>
                      </View>
                    </LinearGradient>
                  </View>

                  {/* Copy */}
                  <Animated.View
                    entering={FadeInDown.delay(100).springify().damping(16)}
                    className="mt-8"
                  >
                    <Text variant="title" center weight="bold">
                      {slide.title}
                    </Text>
                    <Text
                      color="muted"
                      center
                      className="mt-3 px-2 text-[16px] leading-relaxed"
                    >
                      {slide.desc}
                    </Text>
                  </Animated.View>
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Dots */}
        <View className="flex-row items-center justify-center gap-2 pb-6 pt-2">
          {slides.map((slide, i) => (
            <View
              key={slide.key}
              className={
                i === index
                  ? 'h-2 w-6 rounded-full bg-primary'
                  : 'h-2 w-2 rounded-full bg-border'
              }
            />
          ))}
        </View>

        {/* CTA */}
        <View className="px-6 pb-6">
          <Button
            label={isLast ? t('common.getStarted') : t('auth.next')}
            size="lg"
            icon="arrow-forward"
            iconPosition="right"
            onPress={handleNext}
          />
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}
