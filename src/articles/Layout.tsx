import type { ReactNode } from 'react';

import { BgLines } from '../components/BgLines';
import { Overlay } from '../components/Overlay';
import { Footer } from '../sections/Footer';

/** Frame of the pages in /articles/. `controls` are the menu and the buttons fixed to the screen. */
export const Layout = ({ controls, children }: { controls: ReactNode; children: ReactNode }) => (
    <>
        <Overlay />
        <BgLines />
        {controls}

        <main>
            {children}
            <Footer />
        </main>
    </>
);
