import classNames from 'classnames';

type TProps = {
    list: string[];
    className?: string;
};

export const Badges = ({ list, className }: TProps) => (
    <span className={classNames('mt-1 flex flex-wrap gap-2', className)}>
        {list.map((item) => (
            <span
                key={item}
                className="rounded-[4px] bg-badge px-2 py-1 text-3xs leading-normal font-medium text-text-secondary uppercase"
            >
                {item}
            </span>
        ))}
    </span>
);
