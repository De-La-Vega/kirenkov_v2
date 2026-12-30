import i18next, { type InitOptions } from 'i18next';

import { LANGUAGE } from './enums';
import translationEN from './locales/en/translation.json';
import translationRU from './locales/ru/translation.json';

export const I18N_OPTIONS: InitOptions = {
    resources: {
        [LANGUAGE.EN]: { translation: translationEN },
        [LANGUAGE.RU]: { translation: translationRU },
    },
    supportedLngs: Object.values(LANGUAGE),
    nonExplicitSupportedLngs: true,
    fallbackLng: LANGUAGE.EN,
    interpolation: { escapeValue: false },
};

/** Translations of a page with a fixed language, regardless of the one the visitor prefers. */
export const createI18n = (lng: string) => {
    const instance = i18next.createInstance();
    instance.init({ ...I18N_OPTIONS, lng });

    return instance;
};
