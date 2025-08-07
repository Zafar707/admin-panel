import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Til fayllarini import qilamiz
import uzTranslation from './locales/uz.json';
import ruTranslation from './locales/ru.json';
import enTranslation from './locales/en.json';

const resources = {
  uz: {
    translation: uzTranslation
  },
  ru: {
    translation: ruTranslation
  },
  en: {
    translation: enTranslation
  }
};

i18n
  // brauzer tilini avtomatik aniqlash uchun plagin
  .use(LanguageDetector)
  // react-i18next ni ulash
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en', // Agar tanlangan til topilmasa, bu tildan foydalaniladi
    debug: true, // Rivojlanish paytida debug rejimini yoqib qo'yish foydali
    detection: {
      order: ['queryString', 'cookie', 'localStorage', 'sessionStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'] // Tanlangan tilni localStorage ga saqlash
    },
    interpolation: {
      escapeValue: false // React xss dan himoyalangan, shuning uchun bu shart emas
    }
  });

export default i18n;