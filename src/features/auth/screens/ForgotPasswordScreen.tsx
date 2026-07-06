import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Button, ControlledInput } from '@/components/ui';
import { toast } from '@/lib/store';
import type { ApiError } from '@/types';

import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useAuth } from '../hooks/useAuth';
import { forgotPasswordSchema, type ForgotPasswordForm } from '../schemas';

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const { forgotPassword, isSendingReset } = useAuth();

  const { control, handleSubmit } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async ({ email }) => {
    try {
      await forgotPassword(email);
      toast.success('Reset link sent. Check your inbox.');
      router.back();
    } catch (error) {
      toast.error((error as ApiError).message ?? t('errors.generic'));
    }
  });

  return (
    <AuthScreenLayout
      title={t('auth.resetPassword')}
      subtitle={t('auth.resetPasswordHint')}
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
      <Button
        label={t('auth.resetPassword')}
        size="lg"
        loading={isSendingReset}
        onPress={onSubmit}
        className="mt-2"
      />
    </AuthScreenLayout>
  );
}
