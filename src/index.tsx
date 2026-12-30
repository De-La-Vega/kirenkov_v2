import React from 'react';
import ReactDOM from 'react-dom/client';

import 'normalize.css';
import './index.scss';
import 'photoswipe/dist/photoswipe.css'
import { Main } from './Main';
import './i18n';

import { ThemeProvider } from './components/ThemeSwitcher/ThemeContext'

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <React.StrictMode>
        <ThemeProvider>
            <Main />
        </ThemeProvider>
    </React.StrictMode>
);
