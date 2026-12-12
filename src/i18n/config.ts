import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from './locales/en/common.json';
import arCommon from './locales/ar/common.json';
import { STORAGE_KEYS } from '@/src/lib/constants';
import type { Language } from '@/src/types';

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const pathname = window.location.pathname;
  if (pathname.startsWith('/ar')) return 'ar';
  if (pathname.startsWith('/en')) return 'en';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.language);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    ar: { common: arCommon },
  },
  lng: detectInitialLanguage(),
  fallbackLng: 'en',
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
