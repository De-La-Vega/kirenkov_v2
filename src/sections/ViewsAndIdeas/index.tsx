import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Badges } from '../../components/Badges';
import { Image } from '../../components/Image';
import { Section } from '../../components/Section';
import { getViewsAndIdeasData } from '../../data/viewsAndIdeas';
import { SECTION } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';

export const ViewsAndIdeas = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const items = useMemo(() => getViewsAndIdeasData(language), [language]);

    return (
        <Section id={SECTION.VIEWS_AND_IDEAS} title={t('navigation.viewsAndIdeas')} className="bg-surface-1">
            <ul className="grid grid-cols-[repeat(2,47.5%)] gap-x-[5%] gap-y-10 lg:grid-cols-[repeat(3,30%)]">
                {items.map(({ link, image, label, tags }) => (
                    <li key={link}>
                        <a
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            className="block transition-all hover:text-text-secondary"
                        >
                            <div className="group mb-2 h-50 overflow-hidden rounded-[4px] bg-surface-2 shadow-[0_0_20px_0_#0000ff10]">
                                <Image image={image} cover />
                            </div>
                            <Badges list={tags} />
                            <h3 className="mt-4 text-md leading-normal font-semibold">{label}</h3>
                            <span className="sr-only">{t('viewsAndIdeas.semanticDescriptions.link')}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
};
