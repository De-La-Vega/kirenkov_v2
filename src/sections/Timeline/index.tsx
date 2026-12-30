import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Section } from '../../components/Section';
import { getTimelineData } from '../../data/timeline';
import { SECTION, type TIMELINE_KIND } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';

import { getTimelineLayout } from './layout';
import { TimelineFilters } from './TimelineFilters';
import { TimelineItem } from './TimelineItem';
import { useWave } from './useWave';

export const Timeline = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const [kind, setKind] = useState<TIMELINE_KIND | null>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const { years, gridTemplateRows, rows } = useMemo(
        () =>
            getTimelineLayout(
                getTimelineData(language).filter((item) => kind === null || item.kind === kind),
                new Date().getFullYear(),
            ),
        [kind, language],
    );

    useWave(gridRef, rows);

    return (
        <Section
            id={SECTION.TIMELINE}
            title={t('navigation.timeline')}
            kicker={t('kickers.timeline')}
            className="overflow-clip"
        >
            <TimelineFilters value={kind} onChange={setKind} />

            <div
                ref={gridRef}
                className="grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-x-7 md:gap-x-10"
                style={{ gridTemplateRows }}
            >
                <div className="col-start-2 row-span-full border-l border-dashed border-gray" />

                {years.map(({ year, isNow, gridRow }) => (
                    <div
                        key={year}
                        className="col-start-2 ml-px self-center justify-self-center rounded-[10px] border-2 border-dashed border-primary bg-surface-0 px-1 text-xs leading-[48px] md:px-2"
                        style={{ gridRow }}
                    >
                        {isNow ? t('timeline.now') : year}
                    </div>
                ))}

                {rows.map((row) => (
                    <TimelineItem key={row.item.id} {...row} />
                ))}
            </div>
        </Section>
    );
};
