import { faArrowUp } from '@fortawesome/free-solid-svg-icons/faArrowUp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export const ScrollTop = () => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const update = () => setIsVisible(window.scrollY > window.innerHeight);

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return (
        <button
            type="button"
            aria-label={t('a11y.scrollToTop')}
            onClick={() => window.scrollTo({ top: 0 })}
            className={classNames(
                'fixed right-[calc(--spacing(10)+var(--scrollbar-width))] bottom-10 z-10 flex size-[50px] items-center justify-center rounded-full border-2 border-primary bg-button text-md text-white transition-[color,opacity,visibility,translate] hover:text-primary',
                { 'invisible translate-y-[25px] opacity-0': !isVisible },
            )}
        >
            <FontAwesomeIcon icon={faArrowUp} />
        </button>
    );
};
