import type React from 'react';
import { BgLines } from './components/BgLines';
import { Overlay } from './components/Overlay';
import { ScrollTop } from './components/ScrollTop';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Navigation } from './sections/Navigation';
import { Portfolio } from './sections/Portfolio';
import { Skills } from './sections/Skills';
import { Timeline } from './sections/Timeline';
import { ViewsAndIdeas } from './sections/ViewsAndIdeas';
import { YearsOfExperience } from './sections/YearsOfExperience';

export const Main: React.FC = () => (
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
            <ViewsAndIdeas />
            <Footer />
        </main>
    </>
);
