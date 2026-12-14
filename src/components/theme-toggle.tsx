'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { applyTheme, getStoredTheme, isDarkTheme, type Theme } from '~/lib/theme';
import { iconButtonClass, segmentClass } from './ui/styles';
import { Dropdown, DropdownItem, DropdownLabel } from './ui/dropdown';
import { ComputerDesktopIcon, MoonIcon, SunIcon } from './ui/icons';

const options = [
  { value: 'light', Icon: SunIcon, key: 'lightTheme' },
  { value: 'dark', Icon: MoonIcon, key: 'darkTheme' },
  { value: 'system', Icon: ComputerDesktopIcon, key: 'systemTheme' },
] as const;

function useTheme() {
  const [theme, setThemeState] = useState<Theme | null>(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const t = getStoredTheme();
    setThemeState(t);
    setDark(isDarkTheme(t));
  }, []);

  // Follow the OS while in "system" mode.
  useEffect(() => {
    if (theme !== 'system') return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      applyTheme('system', false);
      setDark(mq.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  const setTheme = (t: Theme) => {
    applyTheme(t);
    setThemeState(t);
    setDark(isDarkTheme(t));
  };

  return { theme, dark, setTheme };
}

export function ThemeToggle() {
  const { t } = useI18n();
  const { theme, dark, setTheme } = useTheme();

  return (
    <Dropdown
      label={t.common.theme}
      triggerClassName={iconButtonClass}
      trigger={
        <span key={dark ? 'dark' : 'light'} className="animate-in spin-in-45 fade-in duration-500">
          {dark ? <MoonIcon className="h-[18px] w-[18px]" /> : <SunIcon className="h-[18px] w-[18px]" />}
        </span>
      }
    >
      <DropdownLabel>{t.common.theme}</DropdownLabel>
      {options.map(({ value, Icon, key }) => (
        <DropdownItem key={value} active={theme === value} onSelect={() => setTheme(value)}>
          <Icon className="h-4 w-4" />
          <span>{t.common[key]}</span>
        </DropdownItem>
      ))}
    </Dropdown>
  );
}

/** Inline segmented control (used on the settings page). */
export function ThemeSegmented() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();

  return (
    <div className="inline-flex rounded-lg border p-1">
      {options.map(({ value, Icon, key }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          className={segmentClass(theme === value)}
        >
          <Icon className="h-4 w-4" />
          {t.common[key]}
        </button>
      ))}
    </div>
  );
}
