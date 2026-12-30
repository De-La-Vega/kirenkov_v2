import { useTranslation } from 'react-i18next';

const EMAIL = 'kirenkov.vitaliy@gmail.com';

export const WriteToMe = () => {
    const { t } = useTranslation();

    return (
        <div>
            <div className="mb-2 text-xs font-medium uppercase">{t('systemInformation.writeToMe')}</div>
            <div className="text-sm">
                <a href={`mailto:${EMAIL}`} className="link-underline [--underline:var(--color-primary)]">
                    {EMAIL}
                </a>
            </div>
        </div>
    );
};
