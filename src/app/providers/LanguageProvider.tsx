import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { STORAGE_KEYS } from '@/src/lib/constants';
import type { Language } from '@/src/types';

interface LanguageContextValue {
  language: Language;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function extractLanguageFromPath(pathname: string): Language | null {
  const match = pathname.match(/^\/(en|ar)(\/|$)/);
  if (match && (match[1] === 'en' || match[1] === 'ar')) {
    return match[1];
  }
  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const pathLang = extractLanguageFromPath(location.pathname);
  const currentLang: Language =
    pathLang ?? (i18n.language === 'ar' ? 'ar' : 'en');
  const dir: 'ltr' | 'rtl' = currentLang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (i18n.language !== currentLang) {
      void i18n.changeLanguage(currentLang);
    }
    const root = document.documentElement;
    root.lang = currentLang;
    root.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, currentLang);
    } catch {
      // Ignore storage errors
    }
  }, [currentLang, dir, i18n]);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === currentLang && extractLanguageFromPath(location.pathname) === nextLang) {
        return;
      }
      try {
        window.localStorage.setItem(STORAGE_KEYS.language, nextLang);
      } catch {
        // Ignore storage errors
      }
      void i18n.changeLanguage(nextLang);

      const currentPathLang = extractLanguageFromPath(location.pathname);
      if (currentPathLang) {
        const rest = location.pathname.slice(`/${currentPathLang}`.length);
        navigate(`/${nextLang}${rest}${location.search}${location.hash}`);
      } else {
        navigate(`/${nextLang}`);
      }
    },
    [currentLang, i18n, location.hash, location.pathname, location.search, navigate],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(currentLang === 'en' ? 'ar' : 'en');
  }, [currentLang, setLanguage]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language: currentLang,
      dir,
      isRtl: dir === 'rtl',
      setLanguage,
      toggleLanguage,
    }),
    [currentLang, dir, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
