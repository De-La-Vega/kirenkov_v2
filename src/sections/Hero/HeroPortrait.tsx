import { useTranslation } from 'react-i18next';

import portraitAvif from '../../assets/hero_preview_800x1000.avif';
import portrait from '../../assets/hero_preview_800x1000.webp';
import portraitRetinaAvif from '../../assets/hero_previewRetina_1600x2000.avif';
import portraitRetina from '../../assets/hero_previewRetina_1600x2000.webp';
import portraitMobileAvif from '../../assets/hero-mobile_preview_400x500.avif';
import portraitMobile from '../../assets/hero-mobile_preview_400x500.webp';

const DESKTOP = '(min-width: 768px)';

/** `index.html` has a static copy of this picture that is shown until the script is loaded. Keep them in sync. */
export const HeroPortrait = () => {
    const { t } = useTranslation();

    return (
        <picture>
            <source media={DESKTOP} type="image/avif" srcSet={`${portraitAvif} 1x, ${portraitRetinaAvif} 2x`} />
            <source media={DESKTOP} srcSet={`${portrait} 1x, ${portraitRetina} 2x`} />
            <source type="image/avif" srcSet={`${portraitMobileAvif} 1x, ${portraitAvif} 2x`} />
            <img
                src={portrait}
                srcSet={`${portraitMobile} 1x, ${portrait} 2x`}
                alt={t('hero.alt')}
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="sync"
                className="absolute -right-[20px] bottom-0 h-auto max-h-screen w-auto max-w-[270px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[800px]"
            />
        </picture>
    );
};
