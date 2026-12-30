import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import { TIMELINE_KIND } from '../../enums';

const FILTERS = [
    { labelKey: 'timeline.tabs.all', value: null },
    { labelKey: 'timeline.tabs.work', value: TIMELINE_KIND.WORK },
    { labelKey: 'timeline.tabs.education', value: TIMELINE_KIND.EDUCATION },
    { labelKey: 'timeline.tabs.hobby', value: TIMELINE_KIND.HOBBY },
];

type TProps = {
    value: TIMELINE_KIND | null;
    onChange: (value: TIMELINE_KIND | null) => void;
};

export const TimelineFilters = ({ value, onChange }: TProps) => {
    const { t } = useTranslation();

    return (
        <div className="relative z-5 mx-auto mb-10 flex gap-3 rounded-[100px] bg-tabs md:max-w-[70%]">
            {FILTERS.map((filter) => (
                <button
                    key={filter.labelKey}
                    type="button"
                    aria-pressed={filter.value === value}
                    onClick={() => onChange(filter.value)}
                    className={classNames(
                        'hover-fill flex-auto rounded-[100px] p-4 text-xs font-semibold uppercase md:flex-1',
                        { 'bg-primary text-ink': filter.value === value },
                    )}
                >
                    {t(filter.labelKey)}
                </button>
            ))}
        </div>
    );
};
