import { Fragment } from 'react';

import type { TContentItem } from '../../models';
import { Subheading } from '../Subheading';

const MARKUP = /(\*\*.+?\*\*|\[[^\]]+\]\([^)\s]+\))/;
const LINK = /^\[(.+)\]\((.+)\)$/;

/** Supports **bold** and [links](https://…), the rest is shown as is. */
const Inline = ({ text }: { text: string }) =>
    text.split(MARKUP).map((part, index) => {
        const key = `${index}-${part}`;
        const link = LINK.exec(part);

        if (link) {
            return (
                <a key={key} href={link[2]} target="_blank" rel="noreferrer" className="link-underline font-semibold">
                    {link[1]}
                </a>
            );
        }
        if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
            return <strong key={key}>{part.slice(2, -2)}</strong>;
        }

        return part;
    });

/** Titled texts from the content files, blank lines separate paragraphs. */
export const RichText = ({ content }: { content: TContentItem[] }) =>
    content.map(({ label, text }) => (
        <Fragment key={label}>
            <Subheading>{label}</Subheading>

            {text
                .trim()
                .split(/\n\s*\n/)
                .map((paragraph) => (
                    <p key={paragraph} className="[p+&]:mt-2">
                        <Inline text={paragraph} />
                    </p>
                ))}
        </Fragment>
    ));
