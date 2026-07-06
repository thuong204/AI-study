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
import { loginSchema, type LoginForm } from '../schemas';

export function LoginScreen() {
  const { t } = useTranslation();
  const { login, isLoggingIn } = useAuth();

  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values);
      router.replace(ROUTES.home);
    } catch (error) {
      toast.error((error as ApiError).message ?? t('errors.generic'));
    }
  });

  return (
    <AuthScreenLayout
      title={t('auth.login')}
      subtitle={t('auth.welcomeSubtitle')}
      footer={
        <View className="flex-row justify-center gap-1">
          <Text color="muted">{t('auth.noAccount')}</Text>
          <Link href={ROUTES.register} asChild>
            <Pressable>
              <Text color="primary" weight="semibold">
                {t('auth.signUp')}
              </Text>
            </Pressable>
          </Link>
        </View>
      }
    >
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

      <Link href={ROUTES.forgotPassword} asChild>
        <Pressable className="self-end">
          <Text color="primary" weight="medium" variant="callout">
            {t('auth.forgotPassword')}
          </Text>
        </Pressable>
      </Link>

      <Button
        label={t('auth.signIn')}
        size="lg"
        loading={isLoggingIn}
        onPress={onSubmit}
        className="mt-2"
      />
    </AuthScreenLayout>
  );
}
