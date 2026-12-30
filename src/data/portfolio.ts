import { faChalkboardTeacher } from '@fortawesome/free-solid-svg-icons/faChalkboardTeacher';
import { faFilm } from '@fortawesome/free-solid-svg-icons/faFilm';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faTasks } from '@fortawesome/free-solid-svg-icons/faTasks';
import type { TFunction } from 'i18next';
// Blogging
import blogging_1 from '../assets/portfolio/blogging-1.mp4';
import blogging_2 from '../assets/portfolio/blogging-2.mp4';
import blogging_3 from '../assets/portfolio/blogging-3.mp4';
import yt_thumbnail from '../assets/portfolio/thumbnail-portfolio.jpeg';
import { SKILLS_TYPE } from '../enums';
import type { TContentItem, TImage, TPortfolioItem, TProject } from '../models';
import { translateObject } from '../utils/translateObject';
import { getImage } from './images';

export const getPortfolioData = (t: TFunction): TPortfolioItem[] => [
    {
        id: SKILLS_TYPE.MANAGEMENT,
        type: SKILLS_TYPE.MANAGEMENT,
        icon: faTasks,
        label: t(`portfolio.list.${SKILLS_TYPE.MANAGEMENT}.label`),
        projects: translateObject<TProject[]>(t, `portfolio.list.${SKILLS_TYPE.MANAGEMENT}.content`),
    },
    {
        id: SKILLS_TYPE.PROGRAMMING,
        type: SKILLS_TYPE.PROGRAMMING,
        icon: faLaptopCode,
        label: t(`portfolio.list.${SKILLS_TYPE.PROGRAMMING}.label`),
        projects: translateObject<TProject[]>(t, `portfolio.list.${SKILLS_TYPE.PROGRAMMING}.content`),
    },
    {
        id: SKILLS_TYPE.BLOGGING,
        type: SKILLS_TYPE.BLOGGING,
        icon: faFilm,
        label: t(`portfolio.list.${SKILLS_TYPE.BLOGGING}.label`),
        content: translateObject<TContentItem[]>(t, `portfolio.list.${SKILLS_TYPE.BLOGGING}.content`),
        video: { id: '2Bo619QsSE4', width: 400, height: 225, thumbnail: yt_thumbnail },
        videoGallery: [
            { id: blogging_1, width: 200, height: 355 },
            { id: blogging_2, width: 200, height: 355 },
            { id: blogging_3, width: 200, height: 355 },
        ],
    },
    {
        id: SKILLS_TYPE.CONSULTING,
        type: SKILLS_TYPE.CONSULTING,
        icon: faChalkboardTeacher,
        label: t(`portfolio.list.${SKILLS_TYPE.CONSULTING}.label`),
        content: translateObject<TContentItem[]>(t, `portfolio.list.${SKILLS_TYPE.CONSULTING}.content`),
        image: getImage('portfolio/consulting_main', t(`portfolio.list.${SKILLS_TYPE.CONSULTING}.label`)),
    },
];

/** Alt texts of the project screenshots, keyed by `imageGalleryKeys` from the translation files. */
const PROJECT_IMAGE_ALT: Record<string, string> = {
    studio_sibur: 'Sibur',
    studio_ecos: 'Ecos',
    studio_uralkali: 'Uralkali',
    fl_dreamline: 'Dreamline',
    fl_home_sea: 'Home sea',
    studio_slav_dvor: 'Slavyanskiy dvor',
    fl_brand_art: 'Brand Art',
    fl_lansklad: 'Lansklad',
    studio_tnk: 'TNK',
};

export const getProjectImages = (keys: string[] = []): TImage[] =>
    keys.map((key) => getImage(`portfolio/freelanceAndStudios/${key}`, PROJECT_IMAGE_ALT[key] ?? ''));
