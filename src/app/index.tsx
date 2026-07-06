import { Redirect } from 'expo-router';

import { ROUTES } from '@/constants';
import { useAuthStore } from '@/lib/store';

/** Entry point: routes to the app or the auth flow based on session state. */
export default function Index() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return <Redirect href={isAuthenticated ? ROUTES.home : ROUTES.welcome} />;
}
