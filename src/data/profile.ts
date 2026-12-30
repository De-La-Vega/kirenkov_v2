import profile from '../content/profile.json';
import type { LANGUAGE } from '../enums';
import { localize } from './localize';

export const CAREER_START_YEAR = profile.careerStart;

export const getPositions = (language: LANGUAGE): string[] =>
    profile.positions.map((position) => localize(position, language));
