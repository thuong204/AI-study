/** Centralized route paths to avoid magic strings across navigation calls. */
export const ROUTES = {
  // Auth
  welcome: '/(auth)/welcome',
  login: '/(auth)/login',
  register: '/(auth)/register',
  forgotPassword: '/(auth)/forgot-password',

  // Tabs
  home: '/(tabs)/home',
  flashcards: '/(tabs)/flashcards',
  quiz: '/(tabs)/quiz',
  progress: '/(tabs)/progress',
  profile: '/(tabs)/profile',

  // Stack
  scanner: '/scanner',
  aiSolution: '/ai-solution',
  aiChat: '/ai-chat',
  premium: '/premium',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
