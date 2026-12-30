import { faFacebook } from '@fortawesome/free-brands-svg-icons/faFacebook';
import { faInstagramSquare } from '@fortawesome/free-brands-svg-icons/faInstagramSquare';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons/faLinkedin';
import { faTwitter } from '@fortawesome/free-brands-svg-icons/faTwitter';
import { faYoutube } from '@fortawesome/free-brands-svg-icons/faYoutube';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

const LINKS = [
    { label: 'LinkedIn', icon: faLinkedin, link: 'https://ru.linkedin.com/in/kirenkov' },
    { label: 'Facebook', icon: faFacebook, link: 'https://www.facebook.com/vitaliy.kirenkov' },
    { label: 'Twitter', icon: faTwitter, link: 'https://twitter.com/VitaliyKirenkov' },
    { label: 'Instagram', icon: faInstagramSquare, link: 'https://www.instagram.com/vitaliy.kirenkov/' },
    { label: 'YouTube', icon: faYoutube, link: 'https://www.youtube.com/@prosto_razrabotka' },
];

export const FollowMe = ({ listClassName }: { listClassName?: string }) => {
    const { t } = useTranslation();

    return (
        <div>
            <div className="mb-2 text-xs font-medium uppercase">{t('systemInformation.subscribe')}</div>

            <ul className={classNames('flex gap-5', listClassName)}>
                {LINKS.map(({ label, icon, link }) => (
                    <li key={label}>
                        <a
                            href={link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={label}
                            className="group/icon relative -m-1 block p-1 text-md after:absolute after:inset-x-1 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100"
                        >
                            <FontAwesomeIcon
                                icon={icon}
                                className="transition-transform motion-safe:group-hover/icon:-translate-y-0.5 motion-safe:group-focus-visible/icon:-translate-y-0.5"
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};
