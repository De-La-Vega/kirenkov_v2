import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import portrait from '../../assets/hero_preview_800x1000.webp';
import portraitRetina from '../../assets/hero_previewRetina_1600x2000.webp';
import portraitMobile from '../../assets/hero-mobile_preview_400x500.webp';
import { Container } from '../../components/Container';
import { FollowMe } from '../../components/FollowMe';
import { WriteToMe } from '../../components/WriteToMe';
import { SECTION } from '../../enums';
import { translateObject } from '../../utils/translateObject';

export const Hero = () => {
    const { t } = useTranslation();
    const positionRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const typed = new Typed(positionRef.current, {
            strings: translateObject<string[]>(t, 'hero.position'),
            typeSpeed: 30,
            backSpeed: 30,
            cursorChar: '|',
            loop: true,
        });

        return () => typed.destroy();
    }, [t]);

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
                    <picture>
                        <source media="(min-width: 768px)" srcSet={`${portrait} 1x, ${portraitRetina} 2x`} />
                        <img
                            src={portrait}
                            srcSet={`${portraitMobile} 1x, ${portrait} 2x`}
                            alt={t('hero.alt')}
                            width="800"
                            height="1000"
                            fetchPriority="high"
                            className="absolute -right-[20px] bottom-0 h-auto max-h-screen w-auto max-w-[270px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[800px]"
                        />
                    </picture>

                    <div className="flex h-full">
                        <div className="mt-[20vh] flex-1 bg-primary" />
                        <div className="flex-1 bg-indigo" />
                    </div>
                </div>
            </Container>
        </header>
    );
};
