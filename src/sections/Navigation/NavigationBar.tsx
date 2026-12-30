import { faBars } from '@fortawesome/free-solid-svg-icons/faBars';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import { Logo } from '../../components/Logo';
import { SECTION } from '../../enums';

export const ROUND_BUTTON =
    'flex items-center justify-center rounded-full border-2 border-primary bg-button text-md text-white transition-colors hover:text-primary';

type TProps = {
    homeUrl?: string;
    isOpen?: boolean;
    onOpen?: () => void;
};

/** The part of the navigation that is always visible. Static pages show it before the script is loaded. */
export const NavigationBar = ({ homeUrl = '', isOpen = false, onOpen }: TProps) => {
    const { t } = useTranslation();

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
                className={classNames(
                    ROUND_BUTTON,
                    'fixed top-10 right-[calc(--spacing(10)+var(--scrollbar-width))] z-10 size-[50px]',
                )}
                onClick={onOpen}
            >
                <FontAwesomeIcon icon={faBars} />
            </button>
        </>
    );
};
