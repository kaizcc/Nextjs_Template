import config from '~/config';
import { htmlLang, locales } from '~/i18n/config';

export type Theme = 'light' | 'dark' | 'system';
export const THEME_KEY = 'theme';
export const LOCALE_KEY = 'locale';

/**
 * Runs in <head> before first paint: applies the stored theme (no flash),
 * sets <html lang> from the URL and marks JS as available for animations.
 */
export const headScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('${THEME_KEY}')||'${config.theme}';if(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');var L=${JSON.stringify(htmlLang)},l=location.pathname.split('/')[1];if(${JSON.stringify(locales)}.indexOf(l)>-1)d.lang=L[l]}catch(e){}})()`;

export function getStoredTheme(): Theme {
  try {
    return (localStorage.getItem(THEME_KEY) as Theme) || config.theme;
  } catch {
    return config.theme;
  }
}

export function isDarkTheme(theme: Theme) {
  return theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
}

export function applyTheme(theme: Theme, animate = true) {
  const update = () => document.documentElement.classList.toggle('dark', isDarkTheme(theme));
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}

  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (animate && doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    doc.startViewTransition(update);
  } else {
    update();
  }
}
