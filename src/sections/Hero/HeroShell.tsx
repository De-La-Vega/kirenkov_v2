import { BgLines } from '../../components/BgLines';
import { Overlay } from '../../components/Overlay';
import type { LANGUAGE } from '../../enums';
import { NavigationBar } from '../Navigation/NavigationBar';

import { Hero } from '.';

/**
 * Static first screen of the home page. `index.html` has it in every language and `index.css` shows the right one,
 * so that the page looks complete before React replaces it.
 */
export const HeroShell = ({ language }: { language: LANGUAGE }) => (
    <div data-hero-shell data-language={language}>
        <Overlay />
        <BgLines />
        <NavigationBar />
        <main>
            <Hero />
            {/* Makes the page scrollable, otherwise it moves when the scrollbar appears */}
            <div className="h-screen bg-surface-1" />
        </main>
    </div>
);
