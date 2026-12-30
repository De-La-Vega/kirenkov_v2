import { SKILLS_TYPE } from '../enums';

/** Sets the `accent` color of an area of expertise for the element and its children. */
export const ACCENT_CLASS: Record<SKILLS_TYPE, string> = {
    [SKILLS_TYPE.MANAGEMENT]: '[--accent:var(--accent-management)]',
    [SKILLS_TYPE.PROGRAMMING]: '[--accent:var(--accent-programming)]',
    [SKILLS_TYPE.BLOGGING]: '[--accent:var(--accent-blogging)]',
    [SKILLS_TYPE.CONSULTING]: '[--accent:var(--accent-consulting)]',
};
