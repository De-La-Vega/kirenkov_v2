import classNames from 'classnames';

import { GalleryWrapper } from '../../components/GalleryWrapper';
import { RichText } from '../../components/RichText';
import type { TSkillsItem } from '../../models';
import { ACCENT_CLASS } from '../../utils/accent';

export const SkillsContent = ({ item }: { item: TSkillsItem }) => (
    <div
        role="tabpanel"
        aria-label={item.label}
        className={classNames('border-2 border-accent p-10 max-sm:flex max-sm:flex-col', ACCENT_CLASS[item.type])}
    >
        <div className="mb-4 text-md leading-normal font-semibold lg:hidden">{item.label}</div>

        {item.image && (
            <GalleryWrapper images={[item.image]} itemClassName="float-right mb-5 ml-5 max-sm:self-center" />
        )}

        <div className="text-sm leading-normal">
            <RichText content={item.content} />
        </div>

        {!!item.imageGallery?.length && (
            <div className="mt-5 grid grid-cols-[repeat(2,49%)] justify-items-center gap-x-[2%] gap-y-5 sm:grid-cols-[repeat(3,33%)] sm:gap-x-[0.5%] md:grid-cols-[repeat(4,21.25%)] md:gap-x-[5%] md:gap-y-10">
                <GalleryWrapper images={item.imageGallery} />
            </div>
        )}
    </div>
);
