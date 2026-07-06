import { Easing } from 'react-native-reanimated';

/** Shared Reanimated timing/spring presets for a consistent motion language. */
export const springConfig = {
  gentle: { damping: 18, stiffness: 160, mass: 1 },
  bouncy: { damping: 12, stiffness: 180, mass: 0.9 },
  stiff: { damping: 24, stiffness: 260, mass: 1 },
} as const;

export const timingConfig = {
  fast: { duration: 150, easing: Easing.out(Easing.cubic) },
  base: { duration: 250, easing: Easing.out(Easing.cubic) },
  slow: { duration: 400, easing: Easing.out(Easing.cubic) },
} as const;

export const durations = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;
