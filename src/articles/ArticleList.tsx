import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { CARD_GRID, Card } from '../components/Card';
import { Container } from '../components/Container';
import { formatDate, getArticlesData } from '../data/articles';
import { useLanguage } from '../hooks/useLanguage';

/** Content of /articles/ */
export const ArticleList = () => {
    const { t } = useTranslation();
    const language = useLanguage();
    const articles = useMemo(() => getArticlesData(language), [language]);

    return (
        <section className="pt-35 pb-15">
            <Container>
                <h1 className="mb-10 font-heading text-xl font-semibold uppercase">{t('articles.title')}</h1>

                <ul className={CARD_GRID}>
                    {articles.map(({ slug, link, image, label, tags, lang, date, description }) => (
                        <li key={slug}>
                            <Card
                                link={link}
                                image={image}
                                label={label}
                                tags={tags}
                                lang={lang === language ? undefined : lang}
                                heading="h2"
                                isWide
                            >
                                <p
                                    lang={lang}
                                    className="mt-2 text-sm leading-normal text-text-secondary max-md:hidden"
                                >
                                    {description}
                                </p>
                                <time dateTime={date} className="mt-3 block text-xs text-text-secondary">
                                    {formatDate(date, language)}
                                </time>
                            </Card>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
};
