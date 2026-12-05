'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'vi' | 'en' | 'ja' | 'sign';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('vi');

  const normalizeLanguage = (lang: Language | string | null): Language => {
    if (lang === 'sign') return 'vi';
    if (lang === 'vi' || lang === 'en' || lang === 'ja') return lang;
    return 'vi';
  };

  const updateLanguage = (lang: Language) => {
    setLanguage(normalizeLanguage(lang));
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    const normalized = normalizeLanguage(savedLanguage);
    updateLanguage(normalized);
  }, []);

  useEffect(() => {
    localStorage.setItem('language', normalizeLanguage(language));
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: updateLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
