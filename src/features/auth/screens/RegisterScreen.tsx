import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Button, ControlledInput, Text } from '@/components/ui';
import { ROUTES } from '@/constants';
import { toast } from '@/lib/store';
import type { ApiError } from '@/types';

import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useAuth } from '../hooks/useAuth';
import { registerSchema, type RegisterForm } from '../schemas';

export function RegisterScreen() {
  const { t } = useTranslation();
  const { register, isRegistering } = useAuth();

  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await register(values);
      router.replace(ROUTES.home);
    } catch (error) {
      toast.error((error as ApiError).message ?? t('errors.generic'));
    }
  });

  return (
    <AuthScreenLayout
      title={t('auth.register')}
      subtitle={t('auth.welcomeSubtitle')}
      footer={
        <View className="flex-row justify-center gap-1">
          <Text color="muted">{t('auth.haveAccount')}</Text>
          <Link href={ROUTES.login} asChild>
            <Pressable>
              <Text color="primary" weight="semibold">
                {t('auth.signIn')}
              </Text>
            </Pressable>
          </Link>
        </View>
      }
    >
      <ControlledInput
        control={control}
        name="fullName"
        label={t('auth.fullName')}
        icon="person-outline"
        placeholder="Jane Doe"
        autoCapitalize="words"
      />
      <ControlledInput
        control={control}
        name="email"
        label={t('auth.email')}
        icon="mail-outline"
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <ControlledInput
        control={control}
        name="password"
        label={t('auth.password')}
        icon="lock-closed-outline"
        placeholder="••••••••"
        secure
        autoCapitalize="none"
      />

      <Button
        label={t('auth.signUp')}
        size="lg"
        loading={isRegistering}
        onPress={onSubmit}
        className="mt-2"
      />
    </AuthScreenLayout>
  );
}
