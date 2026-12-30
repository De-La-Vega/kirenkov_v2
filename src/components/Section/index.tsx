import classNames from 'classnames';
import type { ReactNode } from 'react';

import type { SECTION } from '../../enums';
import { Container } from '../Container';

type TProps = {
    id: SECTION;
    title: string;
    /** Short phrase above the title that adds to it */
    kicker: string;
    className?: string;
    children: ReactNode;
};

export const Section = ({ id, title, kicker, className, children }: TProps) => (
    <section id={id} aria-labelledby={`${id}-heading`} className={classNames('py-15', className)}>
        <Container>
            <div className="mb-10 font-heading">
                <p className="mb-3 flex items-center gap-3 text-sm font-medium text-text-secondary before:h-0.5 before:w-8 before:shrink-0 before:bg-primary">
                    {kicker}
                </p>
                <h2 id={`${id}-heading`} className="text-xl font-semibold uppercase">
                    {title}
                </h2>
            </div>

            {children}
        </Container>
    </section>
);
