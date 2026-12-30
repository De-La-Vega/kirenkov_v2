import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { CARD_GRID, Card } from '../../components/Card';
import { Section } from '../../components/Section';
import { ARTICLES_URL, getArticlesData } from '../../data/articles';
import { getViewsAndIdeasData } from '../../data/viewsAndIdeas';
import { SECTION } from '../../enums';
import { useLanguage } from '../../hooks/useLanguage';

const LATEST_ARTICLES = 6;

export const ViewsAndIdeas = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const articles = useMemo(() => getArticlesData(language).slice(0, LATEST_ARTICLES), [language]);
    const items = useMemo(() => getViewsAndIdeasData(language), [language]);

    return (
        <Section id={SECTION.VIEWS_AND_IDEAS} title={t('navigation.viewsAndIdeas')} className="bg-surface-1">
            {articles.length > 0 && (
                <div className="mb-15">
                    <ul className={CARD_GRID}>
                        {articles.map(({ slug, link, image, label, tags, lang }) => (
                            <li key={slug}>
                                <Card
                                    link={link}
                                    image={image}
                                    label={label}
                                    tags={tags}
                                    lang={lang === language ? undefined : lang}
                                    isWide
                                />
                            </li>
                        ))}
                    </ul>
                    <p className="mt-10 text-sm">
                        <a href={ARTICLES_URL} className="link-underline font-semibold">
                            {t('articles.all')}
                        </a>
                    </p>
                </div>
            )}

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
