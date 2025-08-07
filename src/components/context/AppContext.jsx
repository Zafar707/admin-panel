import React, { createContext, useState, useContext, useEffect } from 'react';
import uzTranslations from '../../locales/uz.json';
import ruTranslations from '../../locales/ru.json';
import enTranslations from '../../locales/en.json';

const AppContext = createContext();

const translations = {
  uz: uzTranslations,
  ru: ruTranslations,
  en: enTranslations
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'uz');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const setLanguage = (newLang) => {
    setLang(newLang);
  };

  useEffect(() => {
    localStorage.setItem('theme', theme);
    localStorage.setItem('lang', lang);

    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, lang]);

  return (
    <AppContext.Provider value={{ theme, lang, toggleTheme, setLanguage, t: translations[lang] }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);