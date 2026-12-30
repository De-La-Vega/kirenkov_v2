import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import '../i18n';

import { Controls } from './Controls';

/** The list itself is static in both languages, `src/i18n.ts` switches it with the `lang` of the page. */
export const ListControls = () => {
    const { t } = useTranslation();
    const title = `${t('articles.title')} | ${t('hero.alt')}`;

    useEffect(() => {
        document.title = title;
    }, [title]);

    return <Controls hasLanguageSwitcher />;
};
