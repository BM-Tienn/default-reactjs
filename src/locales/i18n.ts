import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import LanguageDetector from 'i18next-browser-languagedetector';

import { ConvertedToObjectType } from './types';

// Import translation files using ES module syntax
import enTranslations from './en/translation.json';
import viTranslations from './vi/translation.json';

// Define translations object using imported JSON files
const translations = {
  en: enTranslations,
  vi: viTranslations,
};

const translationsJson = {
  en: {
    translation: translations.en,
  },
  vi: {
    translation: translations.vi,
  },
};

export type TranslationResource = typeof translations.en;
export type LanguageKey = keyof TranslationResource;

export const translationKeys: ConvertedToObjectType<TranslationResource> =
  {} as any;

/*
 * Converts the static JSON file into an object where keys are identical
 * but values are strings concatenated according to syntax.
 * This is helpful when using the JSON file keys and still have the intellisense support
 * along with type-safety
 */
const convertLanguageJsonToObject = (obj: any, dict: {}, current?: string) => {
  Object.keys(obj).forEach(key => {
    const currentLookupKey = current ? `${current}.${key}` : key;
    if (typeof obj[key] === 'object') {
      dict[key] = {};
      convertLanguageJsonToObject(obj[key], dict[key], currentLookupKey);
    } else {
      dict[key] = currentLookupKey;
    }
  });
};

export const i18n = i18next
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init(
    {
      resources: translationsJson,
      fallbackLng: 'en',
      debug: false, // Disabled debug to prevent console spam

      interpolation: {
        escapeValue: false, // not needed for react as it escapes by default
      },

      // Language detection options - optimized to prevent multiple triggers
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
        lookupLocalStorage: 'i18nextLng',
      },

      // Performance optimizations
      load: 'languageOnly', // Load only the language, not the region
      cleanCode: true, // Clean language codes
      lowerCaseLng: true, // Lowercase language codes

      // Prevent multiple initialization
      initImmediate: false,
    },
    () => {
      convertLanguageJsonToObject(translations.en, translationKeys);
    },
  );
