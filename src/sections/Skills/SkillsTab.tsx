import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';

import type { TSkillsItem } from '../../models';
import { ACCENT_CLASS } from '../../utils/accent';

type TProps = {
    item: TSkillsItem;
    isActive: boolean;
    onClick: () => void;
};

export const SkillsTab = ({ item, isActive, onClick }: TProps) => (
    <button
        type="button"
        role="tab"
        aria-label={item.label}
        aria-selected={isActive}
        onClick={onClick}
        className={classNames(
            'relative flex flex-1 items-center gap-3 rounded-t-[10px] border-2 border-b-0 py-6 text-left transition-all hover:text-accent max-lg:justify-center sm:px-8',
            ACCENT_CLASS[item.type],
            isActive
                ? 'border-accent bg-surface-1 text-accent before:absolute before:inset-x-0 before:top-full before:-mt-[2px] before:h-[6px] before:bg-surface-1'
                : 'border-transparent text-text-secondary',
        )}
    >
        <span className={classNames('origin-bottom text-lg', { 'animate-wiggle': isActive })}>
            <FontAwesomeIcon icon={item.icon} />
        </span>
        <span className="text-sm font-semibold uppercase max-lg:hidden">{item.label}</span>
    </button>
);
