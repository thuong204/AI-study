import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Text } from '@/components/ui';
import { toast, useAuthStore } from '@/lib/store';

import { PlanCard } from '../components/PlanCard';

const perkKeys = ['unlimitedScans', 'advancedAi', 'offline', 'noAds'] as const;

export function PremiumScreen() {
  const { t } = useTranslation();
  const [plan, setPlan] = useState<'monthly' | 'yearly'>('yearly');
  const setUser = useAuthStore((s) => s.setUser);
  const user = useAuthStore((s) => s.user);

  const subscribe = () => {
    if (user) setUser({ ...user, isPremium: true });
    toast.success('Welcome to Premium!');
    router.back();
  };

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        style={{ paddingBottom: 32 }}
      >
        <SafeAreaView edges={['top']}>
          <View className="px-5 pt-2">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-white/20"
            >
              <Ionicons name="close" size={22} color="#fff" />
            </Pressable>
            <View className="mt-6 items-center">
              <View className="h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <Ionicons name="diamond" size={32} color="#fff" />
              </View>
              <Text
                variant="title"
                className="mt-4 text-white"
                center
                weight="bold"
              >
                {t('premium.title')}
              </Text>
              <Text className="mt-1 text-white/80" center>
                {t('premium.subtitle')}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <View className="flex-1 px-5 pt-6">
        {perkKeys.map((key, index) => (
          <Animated.View
            key={key}
            entering={FadeInDown.delay(index * 70).springify()}
            className="mb-3 flex-row items-center gap-3"
          >
            <View className="h-7 w-7 items-center justify-center rounded-full bg-success/15">
              <Ionicons name="checkmark" size={18} color="#22C55E" />
            </View>
            <Text weight="medium">{t(`premium.perks.${key}`)}</Text>
          </Animated.View>
        ))}

        <View className="mt-4 gap-3">
          <PlanCard
            title={t('premium.yearly')}
            price="$49.99"
            period="yr"
            badge={t('premium.bestValue')}
            selected={plan === 'yearly'}
            onPress={() => setPlan('yearly')}
          />
          <PlanCard
            title={t('premium.monthly')}
            price="$6.99"
            period="mo"
            selected={plan === 'monthly'}
            onPress={() => setPlan('monthly')}
          />
        </View>

        <View className="mt-auto pb-8 pt-4">
          <Button
            label={t('premium.subscribe')}
            size="lg"
            onPress={subscribe}
          />
          <Pressable
            onPress={() => toast.info('Nothing to restore')}
            className="mt-3"
          >
            <Text color="muted" center variant="callout">
              {t('premium.restore')}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
