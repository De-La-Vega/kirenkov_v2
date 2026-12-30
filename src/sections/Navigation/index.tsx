import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { faClose } from '@fortawesome/free-solid-svg-icons/faClose';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { Logo } from '../../components/Logo';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';
import { SECTION } from '../../enums';

const LINKS = [
    { section: SECTION.TIMELINE, labelKey: 'navigation.timeline' },
    { section: SECTION.SKILLS, labelKey: 'navigation.skills' },
    { section: SECTION.PORTFOLIO, labelKey: 'navigation.portfolio' },
    { section: SECTION.VIEWS_AND_IDEAS, labelKey: 'navigation.viewsAndIdeas' },
];

const ROUND_BUTTON =
    'flex items-center justify-center rounded-full border-2 border-primary bg-button text-md text-white transition-all hover:text-primary';

type TProps = {
    /** Address of the page with the sections, empty on that page itself */
    homeUrl?: string;
    hasLanguageSwitcher?: boolean;
};

export const Navigation = ({ homeUrl = '', hasLanguageSwitcher = true }: TProps) => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };

        // Lock the page scroll and compensate for the disappeared scrollbar
        const { style } = document.body;
        style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
        style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            style.paddingRight = '';
            style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <>
            <a
                href={`${homeUrl}#${SECTION.HERO}`}
                aria-label="Logo"
                className="absolute top-10 left-[12px] z-10 md:left-10"
            >
                <Logo />
            </a>

            <button
                type="button"
                aria-label={t('a11y.openNavigation')}
                aria-expanded={isOpen}
                className={classNames(ROUND_BUTTON, 'fixed top-10 right-10 z-10 size-[50px]')}
                onClick={() => setIsOpen(true)}
            >
                <FontAwesomeIcon icon={faBars} />
            </button>

            <div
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
                                className="block p-4 text-md transition-all hover:bg-surface-0"
                            >
                                {t(labelKey)}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="mt-auto flex justify-between gap-4">
                    {hasLanguageSwitcher && <LanguageSwitcher />}
                    <ThemeSwitcher />
                </div>
            </nav>
        </>
    );
};
