import { faCloudArrowDown } from '@fortawesome/free-solid-svg-icons/faCloudArrowDown';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type React from 'react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Typed from 'typed.js';
import hero_preview_800x1000_png from '../../assets/hero_preview_800x1000.png';
import hero_preview_800x1000_webp from '../../assets/hero_preview_800x1000.webp';

import hero_previewRetina_1600x2000_png from '../../assets/hero_previewRetina_1600x2000.png';
import hero_previewRetina_1600x2000_webp from '../../assets/hero_previewRetina_1600x2000.webp';
import hero_mobile_preview_400x500_png from '../../assets/hero-mobile_preview_400x500.png';
import hero_mobile_preview_400x500_webp from '../../assets/hero-mobile_preview_400x500.webp';
import { FollowMe } from '../../components/FollowMe';
import { WriteToMe } from '../../components/WriteToMe';

import './index.scss';

export const Hero: React.FC = () => {
    const { t } = useTranslation();
    const elTyped = useRef(null);

    useEffect(() => {
        const typed = new Typed(elTyped.current, {
            strings: t('hero.position', { returnObjects: true }) as string[],
            typeSpeed: 30,
            backSpeed: 30,
            cursorChar: '|',
            loop: true,
        });

        return () => {
            typed.destroy();
        };
    }, [t]);

    return (
        <>
            <header className="g-outer section-hero">
                <div className="g-inner">
                    <div className="section-hero__content-left">
                        <div className="section-hero__position">
                            <span ref={elTyped} />
                        </div>
                        <h1 className="section-hero__name">{t('hero.name')}</h1>
                        <div className="section-hero__follow-me">
                            <FollowMe />
                        </div>
                        <div className="section-hero__write-to-me">
                            <WriteToMe />
                        </div>

                        {false && (
                            <div className="section-hero__download-cv">
                                <a
                                    href="https://drive.google.com/file/d/1Hs8aqvJhKKS01shC096X5taJnPogEwei/view?usp=sharing"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-download-cv"
                                    aria-label="Скачать CV"
                                >
                                    <span className="btn-download-cv__icon">
                                        <FontAwesomeIcon icon={faCloudArrowDown} />
                                    </span>
                                    <span className="btn-download-cv__text">{t('hero.download-cv')}</span>
                                </a>
                            </div>
                        )}
                    </div>
                    <div className="section-hero__content-right">
                        <picture>
                            {/* Для ретина десктопа */}
                            <source
                                media="(min-width: 768px)"
                                srcSet={`${hero_previewRetina_1600x2000_webp} 2x, ${hero_preview_800x1000_webp} 1x`}
                                type="image/webp"
                            />
                            <source
                                media="(min-width: 768px)"
                                srcSet={`${hero_previewRetina_1600x2000_png} 2x, ${hero_preview_800x1000_png} 1x`}
                                type="image/png"
                            />

                            {/* Для мобильных устройств с ретина */}
                            <source
                                media="(max-width: 767px)"
                                srcSet={`${hero_preview_800x1000_webp} 2x, ${hero_mobile_preview_400x500_webp} 1x`}
                                type="image/webp"
                            />
                            <source
                                media="(max-width: 767px)"
                                srcSet={`${hero_preview_800x1000_png} 2x, ${hero_mobile_preview_400x500_png} 1x`}
                                type="image/png"
                            />

                            {/* Для мобильных устройств без ретина */}
                            <source
                                media="(max-width: 767px)"
                                srcSet={hero_mobile_preview_400x500_webp}
                                type="image/webp"
                            />
                            <source
                                media="(max-width: 767px)"
                                srcSet={hero_mobile_preview_400x500_png}
                                type="image/png"
                            />

                            {/* Изображение по умолчанию */}
                            <img
                                className="section-hero__img"
                                src={hero_preview_800x1000_png}
                                alt={t('hero.alt')}
                                width="800"
                                height="1000"
                                fetchPriority="high"
                            />
                        </picture>

                        <div className="section-hero__columns">
                            <div></div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};
