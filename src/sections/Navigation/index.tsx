import { faClose } from '@fortawesome/free-solid-svg-icons/faClose';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { Logo } from '../../components/Logo';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';
import { SECTION } from '../../enums';

import { NavigationBar, ROUND_BUTTON } from './NavigationBar';

const LINKS = [
    { section: SECTION.TIMELINE, labelKey: 'navigation.timeline' },
    { section: SECTION.SKILLS, labelKey: 'navigation.skills' },
    { section: SECTION.PORTFOLIO, labelKey: 'navigation.portfolio' },
    { section: SECTION.ARTICLES, labelKey: 'articles.title' },
    { section: SECTION.PUBLICATIONS, labelKey: 'publications.title' },
];

type TProps = {
    /** Address of the page with the sections, empty on that page itself */
    homeUrl?: string;
};

export const Navigation = ({ homeUrl = '' }: TProps) => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };

        // Lock the page scroll. The content and the fixed elements make up for the disappeared scrollbar, see index.css
        const root = document.documentElement;
        root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`);
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            root.style.removeProperty('--scrollbar-width');
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <>
            <NavigationBar homeUrl={homeUrl} isOpen={isOpen} onOpen={() => setIsOpen(true)} />

            {/* For the mouse and touch only, the keyboard has Escape and the close button */}
            <div
                aria-hidden="true"
                onClick={close}
                className={classNames(
                    'fixed inset-0 z-10 bg-ink transition-[opacity,visibility]',
                    isOpen ? 'opacity-70' : 'invisible opacity-0',
                )}
            />

            <nav
                inert={!isOpen}
                className={classNames(
                    'fixed top-0 right-0 bottom-0 z-15 flex w-100 flex-col bg-surface-1 p-10 transition-all',
                    { 'translate-x-full': !isOpen },
                )}
            >
                <button
                    type="button"
                    aria-label={t('a11y.closeNavigation')}
                    className={classNames(ROUND_BUTTON, 'absolute top-9 right-10 size-[36px]')}
                    onClick={close}
                >
                    <FontAwesomeIcon icon={faClose} />
                </button>

                <a
                    href={`${homeUrl}#${SECTION.HERO}`}
                    aria-label="Logo"
                    className="mx-auto mb-15 block"
                    onClick={close}
                >
                    <Logo />
                </a>

                <ul className="mb-20 divide-y divide-primary border-y border-primary">
                    {LINKS.map(({ section, labelKey }) => (
                        <li key={section}>
                            <a
                                href={`${homeUrl}#${section}`}
                                onClick={close}
                                className="block p-4 text-md transition-all hover:bg-primary hover:text-ink"
                            >
                                {t(labelKey)}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="mt-auto flex justify-between gap-4">
                    <LanguageSwitcher />
                    <ThemeSwitcher />
                </div>
            </nav>
        </>
    );
};
