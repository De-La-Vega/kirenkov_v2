import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import '../i18n';

import { ScrollTop } from '../components/ScrollTop';
import { ThemeProvider } from '../components/ThemeSwitcher/ThemeContext';
import { Navigation } from '../sections/Navigation';

import { ArticleList } from './ArticleList';
import { Layout } from './Layout';

/** Replaces the static list, which is in English, with the one in the language of the visitor. */
export const ListApp = () => {
    const { t } = useTranslation();
    const title = `${t('articles.title')} | ${t('hero.alt')}`;

    useEffect(() => {
        document.title = title;
    }, [title]);

    return (
        <ThemeProvider>
            <Layout
                controls={
                    <>
                        <ScrollTop />
                        <Navigation homeUrl="/" />
                    </>
                }
            >
                <ArticleList />
            </Layout>
        </ThemeProvider>
    );
};
