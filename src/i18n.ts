import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { I18N_OPTIONS } from './createI18n';
import { LANGUAGE, LOCAL_STORAGE_KEY } from './enums';

i18n.on('languageChanged', () => {
    document.documentElement.lang = i18n.resolvedLanguage ?? LANGUAGE.EN;
});

i18n.use(initReactI18next).init({
    ...I18N_OPTIONS,
    lng: localStorage.getItem(LOCAL_STORAGE_KEY.APP_LANGUAGE) ?? navigator.language,
});

export default i18n;
