import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang, TranslationKeys } from '../types';
import { LOCALES } from '../locales';

const LANG_KEY = 'rc-lang';

export interface LanguageContextType {
  lang: Lang;
  t: (key: keyof TranslationKeys) => string;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('uz');

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null;
    if (saved && Object.keys(LOCALES).includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(LANG_KEY, next);
  };

  const t = (key: keyof TranslationKeys) => LOCALES[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
