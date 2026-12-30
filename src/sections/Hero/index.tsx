import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import { Container } from '../../components/Container';
import { FollowMe } from '../../components/FollowMe';
import { WriteToMe } from '../../components/WriteToMe';
import { getPositions } from '../../data/profile';
import { SECTION } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';
import { HeroPortrait } from './HeroPortrait';

export const Hero = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const positionRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const typed = new Typed(positionRef.current, {
            strings: getPositions(language),
            typeSpeed: 30,
            backSpeed: 30,
            cursorChar: '|',
            loop: true,
        });

        return () => typed.destroy();
    }, [language]);

    return (
        <header id={SECTION.HERO} className="relative h-screen min-h-[500px] overflow-hidden font-heading">
            <Container className="h-full max-md:flex max-md:flex-col">
                <div className="z-2 max-md:relative max-md:pt-40 md:absolute md:top-[20%] md:left-0">
                    <div className="mb-4 min-h-[2.8125rem] text-md font-semibold whitespace-nowrap text-primary uppercase md:text-lg">
                        <span ref={positionRef} />
                    </div>
                    <h1 className="mb-10 text-[3.75rem] leading-none font-medium whitespace-pre uppercase md:text-2xl">
                        {t('hero.name')}
                    </h1>
                    <div className="space-y-10 text-gray">
                        <FollowMe />
                        <WriteToMe />
                    </div>
                </div>

                <div className="max-md:relative max-md:flex-1 md:absolute md:top-0 md:right-0 md:h-full md:w-1/2">
                    <HeroPortrait />

                    <div className="flex h-full">
                        <div className="mt-[20vh] flex-1 bg-primary" />
                        <div className="flex-1 bg-indigo" />
                    </div>
                </div>
            </Container>
        </header>
    );
};
