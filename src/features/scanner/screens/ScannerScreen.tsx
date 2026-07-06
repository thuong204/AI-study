import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState, Text } from '@/components/ui';
import { ROUTES } from '@/constants';

/** Camera capture screen that hands the photo off to the AI solver. */
export function ScannerScreen() {
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [capturing, setCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const handleCapture = async () => {
    if (capturing) return;
    setCapturing(true);
    try {
      await cameraRef.current?.takePictureAsync({ quality: 0.6 });
      router.replace(ROUTES.aiSolution);
    } finally {
      setCapturing(false);
    }
  };

  if (!permission) {
    return <View className="flex-1 bg-black" />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background px-6">
        <EmptyState
          icon="camera-outline"
          title={t('scanner.permissionTitle')}
          description={t('scanner.permissionBody')}
          actionLabel={t('scanner.grantPermission')}
          onAction={requestPermission}
        />
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text color="muted">{t('common.cancel')}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back">
        <SafeAreaView className="flex-1 justify-between">
          <View className="flex-row items-center justify-between px-5 pt-2">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-black/40"
            >
              <Ionicons name="close" size={24} color="#fff" />
            </Pressable>
            <Text className="text-white" weight="semibold">
              {t('scanner.title')}
            </Text>
            <View className="w-10" />
          </View>

          <View className="items-center px-8">
            <Animated.View
              entering={FadeIn}
              className="aspect-square w-full rounded-3xl border-2 border-white/70"
            />
            <Text className="mt-4 text-center text-white/80">
              {t('scanner.instruction')}
            </Text>
          </View>

          <View className="items-center pb-8">
            <Pressable
              onPress={handleCapture}
              className="h-20 w-20 items-center justify-center rounded-full border-4 border-white/40"
            >
              <View className="h-16 w-16 rounded-full bg-white" />
            </Pressable>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}
