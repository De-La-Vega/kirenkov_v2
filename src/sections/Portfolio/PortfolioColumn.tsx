import classNames from 'classnames';
import type { ReactNode } from 'react';

type TProps = {
    title: string;
    className?: string;
    children: ReactNode;
};

export const PortfolioColumn = ({ title, className, children }: TProps) => (
    <div className={className}>
        <div
            className={classNames(
                'mb-5 font-heading text-[1.25rem] font-medium text-text-heading uppercase',
                'max-lg:hidden max-md:mb-2 max-md:block',
            )}
        >
            {title}
        </div>

        {children}
    </div>
);
