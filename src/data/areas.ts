import { faChalkboardTeacher } from '@fortawesome/free-solid-svg-icons/faChalkboardTeacher';
import { faFilm } from '@fortawesome/free-solid-svg-icons/faFilm';
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode';
import { faTasks } from '@fortawesome/free-solid-svg-icons/faTasks';

import { SKILLS_TYPE } from '../enums';

export const AREA_ICON = {
    [SKILLS_TYPE.MANAGEMENT]: faTasks,
    [SKILLS_TYPE.PROGRAMMING]: faLaptopCode,
    [SKILLS_TYPE.BLOGGING]: faFilm,
    [SKILLS_TYPE.CONSULTING]: faChalkboardTeacher,
};
