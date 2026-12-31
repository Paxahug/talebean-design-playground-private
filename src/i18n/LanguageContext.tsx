import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppLanguage = 'vi' | 'en';

const STORAGE_KEY = 'tb_language_v1';

type LanguageContextValue = {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
  t: (vi: string, en: string) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  t: (vi: string) => vi,
});

function readInitialLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'vi';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'vi') return stored;
  } catch {
    // Ignore storage access restrictions
  }
  return 'vi';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'vi';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const setLang = (next: AppLanguage) => setLangState(next);
  const toggleLang = () => setLangState(prev => (prev === 'vi' ? 'en' : 'vi'));
  const t = (vi: string, en: string) => (lang === 'en' ? en : vi);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
