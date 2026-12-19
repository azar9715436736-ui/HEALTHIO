import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('healthio_language') || 'en');

  const currentLanguage = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    localStorage.setItem('healthio_language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = currentLanguage.dir || 'ltr';
  }, [lang, currentLanguage.dir]);

  const t = (path) => {
    const keys = path.split('.');
    const readFrom = (obj) => {
      let cur = obj;
      for (const k of keys) {
        if (cur && typeof cur === 'object' && k in cur) {
          cur = cur[k];
        } else {
          return undefined;
        }
      }
      return cur;
    };
    return readFrom(TRANSLATIONS[lang]) ?? readFrom(TRANSLATIONS.en) ?? path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, languages: LANGUAGES, currentLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
