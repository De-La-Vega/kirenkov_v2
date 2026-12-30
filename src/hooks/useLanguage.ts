import { useTranslation } from 'react-i18next';

import { LANGUAGE } from '../enums';

/** Current language of the content files. */
export const useLanguage = (): LANGUAGE =>
    useTranslation().i18n.resolvedLanguage === LANGUAGE.RU ? LANGUAGE.RU : LANGUAGE.EN;
