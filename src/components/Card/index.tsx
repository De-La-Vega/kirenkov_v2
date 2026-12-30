import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons/faArrowUpRightFromSquare';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import type { TImage } from '../../models';
import { Badges } from '../Badges';
import { Image } from '../Image';

export const CARD_GRID = 'grid grid-cols-[repeat(2,47.5%)] gap-x-[5%] gap-y-10 lg:grid-cols-[repeat(3,30%)]';

// Follows the columns of CARD_GRID
const WIDE_SIZES = '(min-width: 62rem) 30vw, 48vw';

type TProps = {
    link: string;
    image: TImage;
    label: string;
    tags: string[];
    isExternal?: boolean;
    /** Language of the title when it differs from the page */
    lang?: string;
    heading?: 'h2' | 'h3';
    /** Keeps the whole width of the picture instead of a fixed height */
    isWide?: boolean;
    children?: ReactNode;
};

export const Card = ({
    link,
    image,
    label,
    tags,
    isExternal = false,
    lang,
    heading: Heading = 'h3',
    isWide = false,
    children,
}: TProps) => {
    const { t } = useTranslation();

    return (
        <a href={link} {...(isExternal && { target: '_blank', rel: 'noreferrer' })} className="group/card block">
            <div
                className={classNames(
                    'mb-2 overflow-hidden rounded-[4px] bg-surface-2 shadow-[0_0_20px_0_#0000ff10]',
                    isWide ? 'aspect-video' : 'h-50',
                )}
            >
                <Image image={image} cover sizes={isWide ? WIDE_SIZES : undefined} />
            </div>
            <Badges list={lang ? [lang, ...tags] : tags} />
            <Heading lang={lang} className="mt-4 text-md leading-normal font-semibold">
                <span className="decoration-primary decoration-2 underline-offset-4 group-hover/card:underline">
                    {label}
                </span>
                {isExternal && (
                    <>
                        {'\u00a0'}
                        {/* Centered on the capital letters of the title */}
                        <FontAwesomeIcon
                            icon={faArrowUpRightFromSquare}
                            className="align-[0.23em]! text-2xs text-text-secondary"
                        />
                    </>
                )}
            </Heading>
            {children}
            <span className="sr-only">{t('publications.semanticDescriptions.link')}</span>
        </a>
    );
};
