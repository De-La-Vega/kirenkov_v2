import { createContext, type ReactNode, useContext, useEffect, useMemo } from 'react';

import { COLOR_THEME, LOCAL_STORAGE_KEY } from '../../enums';
import { useStoredState } from '../../hooks/useStoredState';

type TThemeContext = {
    theme: COLOR_THEME;
    setTheme: (theme: COLOR_THEME) => void;
};

const BROWSER_BAR_COLOR = {
    [COLOR_THEME.LIGHT]: '#F9F9F9',
    [COLOR_THEME.DARK]: '#1C1D20',
};

const ThemeContext = createContext<TThemeContext | undefined>(undefined);

const getSystemTheme = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? COLOR_THEME.DARK : COLOR_THEME.LIGHT;

// index.html applies the same theme before the first paint to avoid a flash.
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useStoredState(LOCAL_STORAGE_KEY.APP_THEME, getSystemTheme(), Object.values(COLOR_THEME));

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR_COLOR[theme]);
    }, [theme]);

    const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

    return <ThemeContext value={value}>{children}</ThemeContext>;
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');

    return context;
};
