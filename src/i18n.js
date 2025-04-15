import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from 'i18next-browser-languagedetector';

import en from "../i18n/en.json";
import fr from "../i18n/fr.json";
import es from "../i18n/es.json";
import nl from "../i18n/nl.json";
import ja from "../i18n/ja.json";
import tr from "../i18n/tr.json";
import pl from "../i18n/pl.json"

i18n
  //.use(LanguageDetector) // - if you want to automatically detect locale from browser
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en }, // English
      fr: { translation: fr }, // French
      es: { translation: es }, // Spanish
      nl: { translation: nl }, // Dutch
      ja: { translation: ja }, // Japanese
      tr: { translation: tr }, // Turkish
      pl: { translation: pl} // Polish
    },
    supportedLngs: ['en', 'fr', 'es', 'nl', 'ja', 'tr', 'pl'],
    debug: true,
    lng: "fr", // - disable this if using the language detector
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
    defaultNS: 'translation'
  });

export default i18n;