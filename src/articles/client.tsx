import { config } from '@fortawesome/fontawesome-svg-core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '../index.css';

import i18n from '../i18n';

import { Controls } from './Controls';
import { CONTROLS_ID } from './constants';
import { ListControls } from './ListControls';

// Part of index.css
config.autoAddCss = false;

const controls = document.getElementById(CONTROLS_ID);
if (!controls) throw new Error('Controls element is missing');

const isArticle = Boolean(document.querySelector('article'));

// The text of an article has one language, its translation is another page
if (isArticle) {
    i18n.on('languageChanged', () => {
        const translation = document.querySelector<HTMLLinkElement>(
            `link[rel="alternate"][hreflang="${i18n.resolvedLanguage}"]`,
        );
        const path = translation && new URL(translation.href).pathname;
        if (path && path !== location.pathname) location.assign(path);
    });
}

createRoot(controls).render(<StrictMode>{isArticle ? <Controls /> : <ListControls />}</StrictMode>);
