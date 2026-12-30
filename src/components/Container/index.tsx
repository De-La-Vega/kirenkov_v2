import classNames from 'classnames';
import type { ReactNode } from 'react';

type TProps = {
    className?: string;
    children: ReactNode;
};

export const Container = ({ className, children }: TProps) => (
    <div
        className={classNames(
            'relative mx-auto w-full px-[12px] sm:w-[540px] md:w-[720px] lg:w-[960px] xl:w-[1140px] 2xl:w-[1320px]',
            className,
        )}
    >
        {children}
    </div>
);
