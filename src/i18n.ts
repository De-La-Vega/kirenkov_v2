import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { LANGUAGE, LOCAL_STORAGE_KEY } from './enums';
import translationEN from './locales/en/translation.json';
import translationRU from './locales/ru/translation.json';

i18n.on('languageChanged', () => {
    document.documentElement.lang = i18n.resolvedLanguage ?? LANGUAGE.EN;
});

i18n.use(initReactI18next).init({
    resources: {
        [LANGUAGE.EN]: { translation: translationEN },
        [LANGUAGE.RU]: { translation: translationRU },
    },
    lng: localStorage.getItem(LOCAL_STORAGE_KEY.APP_LANGUAGE) ?? navigator.language,
    supportedLngs: Object.values(LANGUAGE),
    nonExplicitSupportedLngs: true,
    fallbackLng: LANGUAGE.EN,
    interpolation: { escapeValue: false },
});

export default i18n;
