import classNames from 'classnames';
import type { ReactNode } from 'react';

import type { SECTION } from '../../enums';
import { Container } from '../Container';

type TProps = {
    id: SECTION;
    title: string;
    className?: string;
    children: ReactNode;
};

export const Section = ({ id, title, className, children }: TProps) => (
    <section id={id} aria-labelledby={`${id}-heading`} className={classNames('py-15', className)}>
        <Container>
            <div className="mb-10 font-heading uppercase">
                <p className="mb-2 text-sm font-medium text-primary">{title}</p>
                <h2 id={`${id}-heading`} className="text-xl font-semibold">
                    {title}
                </h2>
            </div>

            {children}
        </Container>
    </section>
);
