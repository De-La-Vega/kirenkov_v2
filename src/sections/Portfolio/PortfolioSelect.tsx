import { faChevronDown } from '@fortawesome/free-solid-svg-icons/faChevronDown';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type TProps<T extends string> = {
    label: string;
    value: T;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
};

/** Replaces the list of tabs on mobile. */
export const PortfolioSelect = <T extends string>({ label, value, options, onChange }: TProps<T>) => (
    <div className="relative md:hidden">
        <select
            aria-label={label}
            value={value}
            onChange={(event) => onChange(event.target.value as T)}
            className="w-full appearance-none border-2 border-primary py-3 pr-10 pl-4 text-sm leading-normal font-medium"
        >
            {options.map((option) => (
                <option key={option.value} value={option.value} className="bg-surface-0">
                    {option.label}
                </option>
            ))}
        </select>
        <FontAwesomeIcon
            icon={faChevronDown}
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-primary"
        />
    </div>
);
