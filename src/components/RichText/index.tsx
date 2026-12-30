import { Fragment } from 'react';
import { Trans } from 'react-i18next';

import type { TContentItem } from '../../models';
import { Subheading } from '../Subheading';

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@prosto_razrabotka';

const COMPONENTS = {
    youtube: (
        // biome-ignore lint/a11y/useAnchorContent: <Trans> fills the link with the translated text
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="link-underline font-semibold" />
    ),
};

/** Titled paragraphs from the translation files, which may contain simple markup. */
export const RichText = ({ content }: { content: TContentItem[] }) =>
    content.map(({ label, text }) => (
        <Fragment key={label}>
            <Subheading>{label}</Subheading>

            {text.map((paragraph) => (
                <p key={paragraph} className="[p+&]:mt-2">
                    <Trans defaults={paragraph} components={COMPONENTS} />
                </p>
            ))}
        </Fragment>
    ));
