import { faChalkboardTeacher } from '@fortawesome/free-solid-svg-icons/faChalkboardTeacher';
import { faFilm } from '@fortawesome/free-solid-svg-icons/faFilm';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faTasks } from '@fortawesome/free-solid-svg-icons/faTasks';
import type { TFunction } from 'i18next';
import { SKILLS_TYPE } from '../enums';
import type { TContentItem, TSkillsItem } from '../models';
import { translateObject } from '../utils/translateObject';

import { getImage } from './images';

const MANAGEMENT_CERTIFICATES = [
    'Project Management Professional (PMP)®',
    'PMI Agile Certified Practitioner (PMI-ACP)®',
    'Advanced Certified ScrumMaster (A-CSM℠)',
    'Inspirational Leadership Skills: Practical Motivational Leadership',
    'Certified Lean Six Sigma White / Lean Six Sigma Yellow Belt',
    'Six Sigma: Certified Lean Six Sigma Green Belt | Accredited',
    'Six Sigma: Certified Lean Six Sigma Black Belt | Accredited',
];

const BLOGGING_CERTIFICATES = [
    'Premiere Pro CC for Beginners: Video Editing in Premiere',
    "Adobe Audition CC: The Beginner's Guide to Adobe Audition",
    'YouTube Marketing: Grow Your Business with YouTube',
    'Be A Video Production & Video Marketing Master!',
    'Complete Filmmaker Guide: Become an Incredible Video Creator',
    'The Complete Video Production Bootcamp',
];

const getCertificates = (type: SKILLS_TYPE, titles: string[]) =>
    titles.map((title, index) => getImage(`skills/${type}_${index + 1}`, title));

export const getSkillsData = (t: TFunction): TSkillsItem[] => [
    {
        id: SKILLS_TYPE.MANAGEMENT,
        type: SKILLS_TYPE.MANAGEMENT,
        icon: faTasks,
        label: t(`skills.list.${SKILLS_TYPE.MANAGEMENT}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.MANAGEMENT}.content`),
        image: getImage('skills/management_main', t(`skills.list.${SKILLS_TYPE.MANAGEMENT}.label`)),
        imageGallery: getCertificates(SKILLS_TYPE.MANAGEMENT, MANAGEMENT_CERTIFICATES),
    },
    {
        id: SKILLS_TYPE.PROGRAMMING,
        type: SKILLS_TYPE.PROGRAMMING,
        icon: faLaptopCode,
        label: t(`skills.list.${SKILLS_TYPE.PROGRAMMING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.PROGRAMMING}.content`),
        image: getImage('skills/programming_main', t(`skills.list.${SKILLS_TYPE.PROGRAMMING}.label`)),
    },
    {
        id: SKILLS_TYPE.BLOGGING,
        type: SKILLS_TYPE.BLOGGING,
        icon: faFilm,
        label: t(`skills.list.${SKILLS_TYPE.BLOGGING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.BLOGGING}.content`),
        image: getImage('skills/blogging_main', t(`skills.list.${SKILLS_TYPE.BLOGGING}.label`)),
        imageGallery: getCertificates(SKILLS_TYPE.BLOGGING, BLOGGING_CERTIFICATES),
    },
    {
        id: SKILLS_TYPE.CONSULTING,
        type: SKILLS_TYPE.CONSULTING,
        icon: faChalkboardTeacher,
        label: t(`skills.list.${SKILLS_TYPE.CONSULTING}.label`),
        content: translateObject<TContentItem[]>(t, `skills.list.${SKILLS_TYPE.CONSULTING}.content`),
        image: getImage('skills/consulting_main', t(`skills.list.${SKILLS_TYPE.CONSULTING}.label`)),
    },
];
