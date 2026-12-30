import { config } from '@fortawesome/fontawesome-svg-core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';

import '../index.css';

import { createI18n } from '../createI18n';

import { Controls } from './Controls';
import { CONTROLS_ID } from './constants';

// Part of index.css
config.autoAddCss = false;

const controls = document.getElementById(CONTROLS_ID);
if (!controls) throw new Error('Controls element is missing');

const root = createRoot(controls);

if (document.querySelector('[data-language]')) {
    // Loaded on demand, because it applies the language of the visitor to the whole page
    const { ListControls } = await import('./ListControls');
    root.render(
        <StrictMode>
            <ListControls />
        </StrictMode>,
    );
} else {
    // An article stays in its own language
    root.render(
        <StrictMode>
            <I18nextProvider i18n={createI18n(document.documentElement.lang)}>
                <Controls hasLanguageSwitcher={false} />
            </I18nextProvider>
        </StrictMode>,
    );
}
