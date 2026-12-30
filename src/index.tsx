import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import 'photoswipe/style.css';
import './index.css';
import './i18n';

import { ThemeProvider } from './components/ThemeSwitcher/ThemeContext';
import { Main } from './Main';

const root = document.getElementById('root');
if (!root) throw new Error('Root element is missing');

createRoot(root).render(
    <StrictMode>
        <ThemeProvider>
            <Main />
        </ThemeProvider>
    </StrictMode>,
);
