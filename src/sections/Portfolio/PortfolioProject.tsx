import { useTranslation } from 'react-i18next';

import { GalleryWrapper } from '../../components/GalleryWrapper';
import { Subheading } from '../../components/Subheading';
import { getProjectImages } from '../../data/portfolio';
import type { TProject } from '../../models';

export const PortfolioProject = ({ project }: { project: TProject }) => {
    const { t } = useTranslation();
    const { role, label, goal, team, completedObjectives, technologies, tools } = project;
    const images = getProjectImages(project.imageGalleryKeys);

    return (
        <div role="tabpanel" aria-label={label} className="border-t-2 border-primary pt-4 text-sm leading-normal">
            <div className="text-md font-medium">{label}</div>

            <Subheading>{t('portfolio.project.role')}</Subheading>
            <p>{role}</p>

            <Subheading>{t('portfolio.project.goal')}</Subheading>
            <p>{goal}</p>

            <Subheading>{t('portfolio.project.team')}</Subheading>
            <p>{team}</p>

            <Subheading>{t('portfolio.project.completed-objectives')}</Subheading>
            <ol className="list-decimal pl-5">
                {completedObjectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                ))}
            </ol>

            <Subheading>{t('portfolio.project.technologiesAndTools')}</Subheading>
            <p>{[...technologies, ...tools].join(', ')}</p>

            {images.length > 0 && (
                <>
                    <Subheading>{t('portfolio.project.gallery')}</Subheading>
                    <div className="grid grid-cols-[repeat(3,30%)] items-start gap-x-[5%] gap-y-10">
                        <GalleryWrapper images={images} />
                    </div>
                </>
            )}
        </div>
    );
};
