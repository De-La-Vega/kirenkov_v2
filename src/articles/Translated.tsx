import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';

import { createI18n } from '../createI18n';
import { LANGUAGE } from '../enums';

/** Renders a part of a static page in every language, `article.html` shows the one of the visitor. */
export const Translated = ({ children }: { children: ReactNode }) =>
    Object.values(LANGUAGE).map((language) => (
        <I18nextProvider key={language} i18n={createI18n(language)}>
            <div lang={language} data-language={language}>
                {children}
            </div>
        </I18nextProvider>
    ));
