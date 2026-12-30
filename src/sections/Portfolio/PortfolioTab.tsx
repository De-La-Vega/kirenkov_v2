import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';

import { Badges } from '../../components/Badges';

type TProps = {
    label: string;
    isActive: boolean;
    onClick: () => void;
    /** Tabs with an icon collapse to it on tablets */
    icon?: IconDefinition;
    badges?: string[];
};

export const PortfolioTab = ({ label, isActive, onClick, icon, badges }: TProps) => (
    <button
        type="button"
        role="tab"
        aria-label={icon && label}
        aria-selected={isActive}
        onClick={onClick}
        className={classNames(
            'relative -mb-[2px] flex gap-2 border-y-2 border-r-2 px-4 py-3 text-left text-sm leading-normal font-medium transition-[background-color,color]',
            isActive
                ? 'z-2 border-accent text-accent before:absolute before:top-1/2 before:-right-[6px] before:size-[10px] before:-translate-y-1/2 before:rotate-45 before:border-t-2 before:border-r-2 before:border-accent before:bg-surface-0'
                : 'border-y-primary border-r-transparent hover:bg-surface-1',
        )}
    >
        {icon && (
            <span className={classNames('origin-bottom', { 'animate-wiggle': isActive })}>
                <FontAwesomeIcon icon={icon} />
            </span>
        )}
        <span>
            <span className={classNames('block', { 'max-lg:hidden': icon })}>{label}</span>
            {badges && <Badges list={badges} className="max-lg:hidden" />}
        </span>
    </button>
);
