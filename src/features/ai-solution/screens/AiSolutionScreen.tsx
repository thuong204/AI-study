import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Header, Screen } from '@/components/common';
import { Badge, Button, Card, Skeleton, Text } from '@/components/ui';
import { ROUTES } from '@/constants';
import { toast } from '@/lib/store';
import { subjectMeta } from '@/services/mock/seed';

import { useSolution } from '../hooks/useSolution';

function LoadingState({ label }: { label: string }) {
  return (
    <View className="gap-4 pt-6">
      <View className="items-center py-6">
        <View className="h-14 w-14 items-center justify-center rounded-full bg-primary/15">
          <Ionicons name="sparkles" size={26} color="#6366F1" />
        </View>
        <Text color="muted" className="mt-3">
          {label}
        </Text>
      </View>
      {[0, 1, 2].map((i) => (
        <Skeleton key={i} height={80} />
      ))}
    </View>
  );
}

export function AiSolutionScreen() {
  const { t } = useTranslation();
  const { data, isLoading } = useSolution();

  return (
    <Screen scroll>
      <Header title={t('solution.title')} showBack />

      {isLoading || !data ? (
        <LoadingState label={t('scanner.analyzing')} />
      ) : (
        <View className="pt-2">
          <Card variant="filled">
            <Badge label={subjectMeta[data.subject].label} className="mb-2" />
            <Text variant="callout">{data.problem}</Text>
          </Card>

          <Text variant="subheading" className="mb-3 mt-6">
            {t('solution.steps')}
          </Text>

          <View className="gap-3">
            {data.steps.map((step, index) => (
              <Animated.View
                key={step.title}
                entering={FadeInDown.delay(index * 90)
                  .springify()
                  .damping(16)}
              >
                <Card>
                  <View className="flex-row gap-3">
                    <View className="h-7 w-7 items-center justify-center rounded-full bg-primary">
                      <Text
                        className="text-white"
                        variant="caption"
                        weight="bold"
                      >
                        {index + 1}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <Text weight="semibold">{step.title}</Text>
                      <Text color="muted" className="mt-1">
                        {step.detail}
                      </Text>
                    </View>
                  </View>
                </Card>
              </Animated.View>
            ))}
          </View>

          <Animated.View entering={FadeInDown.delay(400)} className="mt-6">
            <Card className="bg-success/10" variant="filled">
              <Text variant="label" color="success">
                {t('solution.finalAnswer')}
              </Text>
              <Text variant="heading" weight="bold" className="mt-1">
                {data.finalAnswer}
              </Text>
            </Card>
          </Animated.View>

          <View className="mt-6 gap-3">
            <Button
              label={t('solution.askFollowUp')}
              icon="chatbubble-ellipses-outline"
              onPress={() => router.push(ROUTES.aiChat)}
            />
            <Button
              label={t('solution.saveToFlashcards')}
              variant="secondary"
              icon="bookmark-outline"
              onPress={() => toast.success('Saved to flashcards')}
            />
          </View>
        </View>
      )}
    </Screen>
  );
}
