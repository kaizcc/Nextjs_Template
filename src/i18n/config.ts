export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/** Labels shown in the language switcher (always in their own language). */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
};

/** Value for <html lang>. */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
};

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

/** Prefix a path with the locale: localize('zh', '/docs') -> '/zh/docs' */
export function localize(locale: Locale, path = '/') {
  return `/${locale}${path === '/' ? '' : path}`;
}

/** Swap the locale segment of a pathname. */
export function switchLocalePath(pathname: string, next: Locale) {
  const parts = pathname.split('/');
  if (isLocale(parts[1])) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join('/') || '/';
}
