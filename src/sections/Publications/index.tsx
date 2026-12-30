import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { CARD_GRID, Card } from '../../components/Card';
import { Section } from '../../components/Section';
import { getPublicationsData } from '../../data/publications';
import { SECTION } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';

/** Interviews and texts on other sites */
export const Publications = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const items = useMemo(() => getPublicationsData(language), [language]);

    return (
        <Section id={SECTION.PUBLICATIONS} title={t('publications.title')} kicker={t('kickers.publications')}>
            <ul className={CARD_GRID}>
                {items.map(({ link, image, label, tags }) => (
                    <li key={link}>
                        <Card link={link} image={image} label={label} tags={tags} isExternal />
                    </li>
                ))}
            </ul>
        </Section>
    );
};
