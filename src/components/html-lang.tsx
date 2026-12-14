'use client';

import { useEffect } from 'react';
import { htmlLang, type Locale } from '~/i18n/config';

/** Keeps <html lang> in sync after client-side locale switches. */
export function HtmlLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);
  return null;
}
