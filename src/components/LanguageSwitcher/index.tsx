import { useTranslation } from 'react-i18next';

import { LANGUAGE, LOCAL_STORAGE_KEY } from '../../enums';
import { Switcher } from '../Switcher';

export const LanguageSwitcher = () => {
    const { t, i18n } = useTranslation();

    const handleChange = (language: LANGUAGE) => {
        i18n.changeLanguage(language);
        localStorage.setItem(LOCAL_STORAGE_KEY.APP_LANGUAGE, language);
    };

    return (
        <Switcher
            label={t('systemInformation.language.label')}
            value={i18n.resolvedLanguage as LANGUAGE}
            options={[
                { value: LANGUAGE.RU, label: t('systemInformation.language.ru') },
                { value: LANGUAGE.EN, label: t('systemInformation.language.en') },
            ]}
            onChange={handleChange}
        />
    );
};
