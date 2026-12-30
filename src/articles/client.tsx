import { config } from '@fortawesome/fontawesome-svg-core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';

import '../index.css';

import { ScrollTop } from '../components/ScrollTop';
import { ThemeProvider } from '../components/ThemeSwitcher/ThemeContext';
import { createI18n } from '../createI18n';
import { Navigation } from '../sections/Navigation';

import { CONTROLS_ID } from './constants';

// Part of index.css
config.autoAddCss = false;

const controls = document.getElementById(CONTROLS_ID);
const root = document.getElementById('root');

if (controls) {
    // An article stays static and in its own language, only the menu and the buttons come alive
    createRoot(controls).render(
        <StrictMode>
            <I18nextProvider i18n={createI18n(document.documentElement.lang)}>
                <ThemeProvider>
                    <ScrollTop />
                    <Navigation homeUrl="/" hasLanguageSwitcher={false} />
                </ThemeProvider>
            </I18nextProvider>
        </StrictMode>,
    );
} else if (root) {
    // Loaded on demand, because it applies the language of the visitor to the whole page
    const { ListApp } = await import('./ListApp');
    createRoot(root).render(
        <StrictMode>
            <ListApp />
        </StrictMode>,
    );
}
