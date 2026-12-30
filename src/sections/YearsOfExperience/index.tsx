import { useTranslation } from 'react-i18next';

import { CAREER_START_YEAR } from '../../data/profile';

export const YearsOfExperience = () => {
    const { t } = useTranslation();

    return (
        <section className="relative overflow-hidden bg-surface-1 py-25 text-center leading-none font-medium uppercase">
            <div className="relative mb-20 font-normal">
                <div className="flex items-center justify-center text-[25rem] leading-[15.625rem] tracking-[-2rem] sm:text-[37.5rem] sm:leading-[28.125rem]">
                    {new Date().getFullYear() - CAREER_START_YEAR}
                    <span className="text-[4.375rem] sm:text-[6.25rem]">+</span>
                </div>
                <div
                    className="absolute top-1/2 animate-marquee text-[12.5rem] leading-[1.15] font-medium whitespace-nowrap opacity-5 sm:text-[18.75rem]"
                    aria-hidden="true"
                >
                    {t('yearsOfExperience.aboutMe')}
                </div>
            </div>
            <div className="text-[5rem] sm:text-[8.125rem]">{t('yearsOfExperience.years')}</div>
            <div className="text-[2.8125rem] sm:text-[4.375rem]">{t('yearsOfExperience.experience')}</div>
        </section>
    );
};
