import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { Text } from '@/components/ui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View className="flex-1 items-center justify-center bg-background px-6">
        <Text variant="heading">This screen doesn&apos;t exist.</Text>
        <Link href="/" className="mt-4">
          <Text color="primary" weight="semibold">
            Go to home
          </Text>
        </Link>
      </View>
    </>
  );
}
