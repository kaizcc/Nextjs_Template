'use client';

import { useEffect, useState } from 'react';
import { getDictionary } from '~/i18n';
import { defaultLocale, isLocale, type Locale } from '~/i18n/config';
import { Button } from './ui/button';
import { Logo } from './ui/logo';
import { Heading } from './ui/typography';

/** Global 404 — picks the language from the URL (works for static hosting). */
export function NotFoundView() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const seg = location.pathname.split('/')[1];
    if (isLocale(seg)) setLocale(seg);
  }, []);

  const t = getDictionary(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex h-(--header-height) w-full max-w-7xl items-center px-5 sm:px-8">
        <Logo href={`/${locale}/`} />
      </header>
      <main className="m-auto flex w-full items-center justify-center px-5 pb-24">
        <div className="flex gap-8 divide-x divide-gray-100 animate-in fade-in slide-in-from-top-8 duration-700 dark:divide-dark-800">
          <Heading type={1}>
            <span className="text-primary">404</span>
          </Heading>
          <div className="flex flex-col gap-4 pl-8">
            <div className="flex flex-col gap-2">
              <Heading type={1}>{t.common.pageNotFound}</Heading>
              <p className="text-gray-500 dark:text-gray-300">{t.common.pageNotFoundSub}</p>
            </div>
            <div>
              <Button variant="outline" href={`/${locale}/`}>
                {t.common.backToHome}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
