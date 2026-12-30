import { ScrollTop } from '../components/ScrollTop';
import { ThemeProvider } from '../components/ThemeSwitcher/ThemeContext';
import { Navigation } from '../sections/Navigation';

/** The menu and the buttons, the only parts of the static pages that need a script */
export const Controls = () => (
    <ThemeProvider>
        <ScrollTop />
        <Navigation homeUrl="/" />
    </ThemeProvider>
);
