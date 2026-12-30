import { faChalkboardTeacher } from '@fortawesome/free-solid-svg-icons/faChalkboardTeacher';
import { faFilm } from '@fortawesome/free-solid-svg-icons/faFilm';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faTasks } from '@fortawesome/free-solid-svg-icons/faTasks';
import type { TFunction } from 'i18next';
import { SKILLS_TYPE } from '../enums';
import type { TContentItem, TSkillsItem } from '../models';
import { translateObject } from '../utils';

import { getGallery } from './skillsGallery';

export const getSkillsData = (t: TFunction): TSkillsItem[] => [
    {
        id: SKILLS_TYPE.MANAGEMENT,
        type: SKILLS_TYPE.MANAGEMENT,
        icon: faTasks,
        label: t(`skills.list.${SKILLS_TYPE.MANAGEMENT}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.MANAGEMENT}.content`),
        ...getGallery(t)[SKILLS_TYPE.MANAGEMENT],
    },
    {
        id: SKILLS_TYPE.PROGRAMMING,
        type: SKILLS_TYPE.PROGRAMMING,
        icon: faLaptopCode,
        label: t(`skills.list.${SKILLS_TYPE.PROGRAMMING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.PROGRAMMING}.content`),
        ...getGallery(t)[SKILLS_TYPE.PROGRAMMING],
    },
    {
        id: SKILLS_TYPE.BLOGGING,
        type: SKILLS_TYPE.BLOGGING,
        icon: faFilm,
        label: t(`skills.list.${SKILLS_TYPE.BLOGGING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.BLOGGING}.content`),
        ...getGallery(t)[SKILLS_TYPE.BLOGGING],
    },
    {
        id: SKILLS_TYPE.CONSULTING,
        type: SKILLS_TYPE.CONSULTING,
        icon: faChalkboardTeacher,
        label: t(`skills.list.${SKILLS_TYPE.CONSULTING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.CONSULTING}.content`),
        ...getGallery(t)[SKILLS_TYPE.CONSULTING],
    },
];
