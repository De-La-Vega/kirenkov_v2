import classNames from 'classnames';

type TProps<T extends string> = {
    label: string;
    value: T | undefined;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
};

export const Switcher = <T extends string>({ label, value, options, onChange }: TProps<T>) => (
    <fieldset>
        <legend className="mb-2">{label}</legend>
        <div className="inline-flex gap-1 rounded-[100px] border border-primary p-1">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                    className={classNames('hover-fill rounded-[100px] px-3 py-2 text-xs transition-all', {
                        'bg-primary text-ink': option.value === value,
                    })}
                >
                    {option.label}
                </button>
            ))}
        </div>
    </fieldset>
);
