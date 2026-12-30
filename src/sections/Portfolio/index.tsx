import classNames from 'classnames';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Section } from '../../components/Section';
import { getPortfolioData } from '../../data/portfolio';
import { LOCAL_STORAGE_KEY, SECTION, SKILLS_TYPE } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';
import { useStoredState } from '../../hooks/useStoredState';
import { ACCENT_CLASS } from '../../utils/accent';

import { PortfolioColumn } from './PortfolioColumn';
import { PortfolioContent } from './PortfolioContent';
import { PortfolioProject } from './PortfolioProject';
import { PortfolioSelect } from './PortfolioSelect';
import { PortfolioTab } from './PortfolioTab';

export const Portfolio = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const portfolio = useMemo(() => getPortfolioData(language), [language]);
    const [activeType, setActiveType] = useStoredState<`${SKILLS_TYPE}`>(
        LOCAL_STORAGE_KEY.ACTIVE_PORTFOLIO_TYPE,
        SKILLS_TYPE.MANAGEMENT,
        Object.values(SKILLS_TYPE),
    );
    const [projectId, setProjectId] = useStoredState<string>(LOCAL_STORAGE_KEY.ACTIVE_PORTFOLIO_PROJECT, '');

    const activeItem = portfolio.find((item) => item.type === activeType);
    const projects = activeItem?.projects;
    const activeProject = projects?.find((project) => project.id === projectId) ?? projects?.[0];

    return (
        <Section id={SECTION.PORTFOLIO} title={t('navigation.portfolio')} kicker={t('kickers.portfolio')}>
            <div className={classNames('flex gap-10 max-lg:gap-5 max-md:flex-col', ACCENT_CLASS[activeType])}>
                <PortfolioColumn title={t('portfolio.subheading.fieldOfActivity')} className="lg:basis-[24%]">
                    <PortfolioSelect
                        label={t('portfolio.subheading.fieldOfActivity')}
                        value={activeType}
                        options={portfolio.map(({ type, label }) => ({ value: type, label }))}
                        onChange={setActiveType}
                    />
                    <div className="flex flex-col max-md:hidden" role="tablist">
                        {portfolio.map(({ type, label, icon }) => (
                            <PortfolioTab
                                key={type}
                                label={label}
                                icon={icon}
                                isActive={type === activeType}
                                onClick={() => setActiveType(type)}
                            />
                        ))}
                    </div>
                </PortfolioColumn>

                {projects && activeProject && (
                    <PortfolioColumn title={t('portfolio.subheading.projects')} className="md:basis-[24%]">
                        <PortfolioSelect
                            label={t('portfolio.subheading.projects')}
                            value={activeProject.id}
                            options={projects.map(({ id, label }) => ({ value: id, label }))}
                            onChange={setProjectId}
                        />
                        <div className="flex flex-col max-md:hidden" role="tablist">
                            {projects.map(({ id, label, classification }) => (
                                <PortfolioTab
                                    key={id}
                                    label={label}
                                    badges={classification}
                                    isActive={id === activeProject.id}
                                    onClick={() => setProjectId(id)}
                                />
                            ))}
                        </div>
                    </PortfolioColumn>
                )}

                <PortfolioColumn title={t('portfolio.subheading.details')} className="grow md:basis-[24%]">
                    {activeProject && <PortfolioProject project={activeProject} />}
                    {activeItem?.content && <PortfolioContent item={activeItem} />}
                </PortfolioColumn>
            </div>
        </Section>
    );
};
