import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import type React from 'react';

import './index.scss';

type TProps = {
    className?: string;
    icon: IconDefinition;
};

export const Point: React.FC<TProps> = ({ className, icon }) => (
    <FontAwesomeIcon icon={icon} className={classNames('point', className)} />
);
