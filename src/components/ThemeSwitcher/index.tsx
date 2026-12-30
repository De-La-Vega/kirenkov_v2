import { useTranslation } from 'react-i18next';

import { COLOR_THEME } from '../../enums';
import { Switcher } from '../Switcher';

import { useTheme } from './ThemeContext';

export const ThemeSwitcher = () => {
    const { t } = useTranslation();
    const { theme, setTheme } = useTheme();

    return (
        <Switcher
            label={t('systemInformation.theme.label')}
            value={theme}
            options={[
                { value: COLOR_THEME.DARK, label: t('systemInformation.theme.dark') },
                { value: COLOR_THEME.LIGHT, label: t('systemInformation.theme.light') },
            ]}
            onChange={setTheme}
        />
    );
};
