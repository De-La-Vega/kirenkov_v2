import portfolio from '../content/portfolio.json';
import projects from '../content/projects.json';
import type { TPortfolioRecord, TProjectRecord } from '../content/schema';
import type { LANGUAGE } from '../enums';
import type { TPortfolioItem, TProject } from '../models';
import { AREA_ICON } from './areas';
import { getSections, localize } from './localize';
import { getClip, getImage, getVideo } from './media';
import { getTags } from './tags';

const getProject = (project: TProjectRecord, language: LANGUAGE): TProject => ({
    id: project.id,
    label: localize(project.title, language),
    role: localize(project.role, language),
    goal: localize(project.goal, language),
    team: localize(project.team, language),
    completedObjectives: localize(project.objectives, language),
    technologies: project.technologies,
    tools: project.tools,
    classification: getTags(project.tags, language),
    images: project.gallery?.map(({ title, image }) => getImage(image, title)) ?? [],
});

export const getPortfolioData = (language: LANGUAGE): TPortfolioItem[] =>
    (portfolio as TPortfolioRecord[]).map(({ type, title, image, video, sections, clips }) => {
        const label = localize(title, language);
        const areaProjects = (projects as TProjectRecord[]).filter(({ area }) => area === type);

        return {
            type,
            label,
            icon: AREA_ICON[type],
            image: image ? getImage(image, label) : undefined,
            video: video ? getVideo(video, 400, 225) : undefined,
            content: sections?.length ? getSections(sections, language) : undefined,
            videoGallery: clips?.length
                ? clips.map((clip) => ({ id: getClip(clip), width: 200, height: 355 }))
                : undefined,
            projects: areaProjects.length ? areaProjects.map((project) => getProject(project, language)) : undefined,
        };
    });
