import { useTranslation } from 'react-i18next';

import { Badges } from '../components/Badges';
import { Container } from '../components/Container';
import { ARTICLES_URL, formatDate } from '../data/articles';
import { getSrcSet } from '../data/media';
import type { TArticle } from '../models';

/** Content of /articles/<slug>/, only rendered to static HTML. */
export const ArticlePage = ({ article, html }: { article: TArticle; html: string }) => {
    const { t } = useTranslation();
    const { label, date, lang, tags, image } = article;

    return (
        <article className="pt-30 pb-15">
            <Container>
                {/* A solid sheet above the noise of the page, long texts are hard to read through it */}
                <div className="relative z-9 mx-auto max-w-[56rem] rounded-[4px] bg-sheet px-5 py-8 max-sm:-mx-[12px] md:px-20 md:py-14">
                    <p className="mb-8 text-sm">
                        <a href={ARTICLES_URL} className="link-underline">
                            {t('articles.all')}
                        </a>
                    </p>

                    <h1 className="mb-4 font-heading text-xl leading-tight font-semibold text-balance">{label}</h1>
                    <p className="mb-4 text-xs text-text-secondary">
                        <time dateTime={date}>{formatDate(date, lang)}</time> · {t('hero.alt')}
                    </p>
                    <Badges list={tags} className="mb-8" />

                    <img
                        src={image.originalRetina.src}
                        srcSet={getSrcSet(image)}
                        sizes="(min-width: 48rem) 46rem, 100vw"
                        width={image.originalRetina.width}
                        height={image.originalRetina.height}
                        alt=""
                        className="mb-10 h-auto w-full rounded-[4px]"
                    />

                    {/* biome-ignore lint/security/noDangerouslySetInnerHtml: the text comes from this repository */}
                    <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />
                </div>
            </Container>
        </article>
    );
};
