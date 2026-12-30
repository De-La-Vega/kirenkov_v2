import { config } from '@fortawesome/fontawesome-svg-core';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'photoswipe/style.css';
import './index.css';
import './i18n';

import { ThemeProvider } from './components/ThemeSwitcher/ThemeContext';
import { Main } from './Main';

// Part of index.css
config.autoAddCss = false;

// Lets index.html know whether a reloaded page opens at the first screen
window.addEventListener('pagehide', () => sessionStorage.setItem('home_scroll', String(window.scrollY)));

const root = document.getElementById('root');
if (!root) throw new Error('Root element is missing');

createRoot(root).render(
    <StrictMode>
        <ThemeProvider>
            <Main />
        </ThemeProvider>
    </StrictMode>,
);
