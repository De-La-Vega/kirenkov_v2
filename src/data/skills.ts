import type { TSkillsRecord } from '../content/schema';
import content from '../content/skills.json';
import type { LANGUAGE } from '../enums';
import type { TSkillsItem } from '../models';
import { AREA_ICON } from './areas';
import { getSections, localize } from './localize';
import { getImage } from './media';

export const getSkillsData = (language: LANGUAGE): TSkillsItem[] =>
    (content as TSkillsRecord[]).map(({ type, title, image, sections, certificates }) => {
        const label = localize(title, language);

        return {
            type,
            label,
            icon: AREA_ICON[type],
            image: getImage(image, label),
            content: getSections(sections, language),
            imageGallery: certificates?.map((certificate) => getImage(certificate.image, certificate.title)),
        };
    });
