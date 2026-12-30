import type React from 'react';

import { FollowMe } from '../../components/FollowMe';
import { Logo } from '../../components/Logo';
import { WriteToMe } from '../../components/WriteToMe';

import './index.scss';

export const Footer: React.FC = () => {
    return (
        <footer className="g-outer section-footer">
            <div className="g-inner">
                <div className="section-footer__logo">
                    <Logo />
                </div>
                <WriteToMe />
                <FollowMe />
            </div>
        </footer>
    );
};
