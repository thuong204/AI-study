import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from './locales/en';
import { vi } from './locales/vi';

export const resources = {
  en: { translation: en },
  vi: { translation: vi },
} as const;

export const supportedLanguages = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
] as const;

export type LanguageCode = (typeof supportedLanguages)[number]['code'];

function resolveDeviceLanguage(): LanguageCode {
  const deviceCode = getLocales()[0]?.languageCode;
  return supportedLanguages.some((l) => l.code === deviceCode)
    ? (deviceCode as LanguageCode)
    : 'en';
}

export function initI18n(language?: LanguageCode) {
  if (i18n.isInitialized) return i18n;

  i18n.use(initReactI18next).init({
    resources,
    lng: language ?? resolveDeviceLanguage(),
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    returnNull: false,
    compatibilityJSON: 'v4',
  });

  return i18n;
}

export function changeLanguage(language: LanguageCode) {
  return i18n.changeLanguage(language);
}

export default i18n;
