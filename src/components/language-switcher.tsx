'use client';

import { usePathname } from 'next/navigation';
import { useI18n } from '~/i18n/provider';
import { localeNames, locales, switchLocalePath, type Locale } from '~/i18n/config';
import { LOCALE_KEY } from '~/lib/theme';
import { iconButtonClass, segmentClass } from './ui/styles';
import { Dropdown, DropdownItem, DropdownLabel } from './ui/dropdown';
import { CheckIcon, LanguageIcon } from './ui/icons';

function remember(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {}
}

export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const pathname = usePathname();

  return (
    <Dropdown
      label={t.common.language}
      triggerClassName={iconButtonClass}
      trigger={<LanguageIcon className="h-[18px] w-[18px]" />}
    >
      <DropdownLabel>{t.common.language}</DropdownLabel>
      {locales.map((l) => (
        <LocaleItem key={l} locale={l} active={l === locale} href={switchLocalePath(pathname, l)} />
      ))}
    </Dropdown>
  );
}

function LocaleItem({ locale, active, href }: { locale: Locale; active: boolean; href: string }) {
  return (
    <span onClickCapture={() => remember(locale)}>
      <DropdownItem href={href} active={active}>
        <span className="flex-1">{localeNames[locale]}</span>
        {active && <CheckIcon className="h-4 w-4" />}
      </DropdownItem>
    </span>
  );
}

/** Inline segmented control (used on the settings page). */
export function LanguageSegmented() {
  const { locale } = useI18n();
  const pathname = usePathname();

  return (
    <div className="inline-flex rounded-lg border p-1">
      {locales.map((l) => (
        <a
          key={l}
          href={switchLocalePath(pathname, l)}
          onClick={() => remember(l)}
          className={segmentClass(l === locale)}
        >
          {localeNames[l]}
        </a>
      ))}
    </div>
  );
}
