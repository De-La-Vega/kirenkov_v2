import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Section } from '../../components/Section';
import { getSkillsData } from '../../data/skills';
import { LOCAL_STORAGE_KEY, SECTION, SKILLS_TYPE } from '../../enums';
import { useStoredState } from '../../hooks/useStoredState';

import { SkillsContent } from './SkillsContent';
import { SkillsTab } from './SkillsTab';

export const Skills = () => {
    const { t } = useTranslation();
    const skills = useMemo(() => getSkillsData(t), [t]);
    const [activeType, setActiveType] = useStoredState(
        LOCAL_STORAGE_KEY.ACTIVE_SKILLS_TYPE,
        SKILLS_TYPE.MANAGEMENT,
        Object.values(SKILLS_TYPE),
    );
    const activeItem = skills.find((item) => item.type === activeType);

    return (
        <Section id={SECTION.SKILLS} title={t('navigation.skills')} className="bg-surface-1">
            <div className="flex gap-[20px]" role="tablist">
                {skills.map((item) => (
                    <SkillsTab
                        key={item.id}
                        item={item}
                        isActive={item.type === activeType}
                        onClick={() => setActiveType(item.type)}
                    />
                ))}
            </div>

            {activeItem && <SkillsContent item={activeItem} />}
        </Section>
    );
};
