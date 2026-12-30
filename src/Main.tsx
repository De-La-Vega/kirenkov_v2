import { useEffect } from 'react';

import { BgLines } from './components/BgLines';
import { Overlay } from './components/Overlay';
import { ScrollTop } from './components/ScrollTop';
import { Articles } from './sections/Articles';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Navigation } from './sections/Navigation';
import { Portfolio } from './sections/Portfolio';
import { Publications } from './sections/Publications';
import { Skills } from './sections/Skills';
import { Timeline } from './sections/Timeline';
import { YearsOfExperience } from './sections/YearsOfExperience';

export const Main = () => {
    // The browser looks for the section of the address before React renders it
    useEffect(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, []);

    return (
        <>
            <Overlay />
            <BgLines />
            <ScrollTop />
            <Navigation />

            <main>
                <Hero />
                <YearsOfExperience />
                <Timeline />
                <Skills />
                <Portfolio />
                <Articles />
                <Publications />
                <Footer />
            </main>
        </>
    );
};
