import type { ReactNode } from 'react';

import { BgLines } from '../components/BgLines';
import { Overlay } from '../components/Overlay';
import { NavigationBar } from '../sections/Navigation/NavigationBar';

import { CONTROLS_ID } from './constants';

/** Static frame of the pages in /articles/ */
export const Layout = ({ children }: { children: ReactNode }) => (
    <>
        <Overlay />
        <BgLines />
        <div id={CONTROLS_ID}>
            <NavigationBar homeUrl="/" />
        </div>
        {children}
    </>
);
