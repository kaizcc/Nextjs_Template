'use client';

import Link from 'next/link';
import { useState } from 'react';
import config from '~/config';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import { Button } from './ui/button';
import { inputClass } from './ui/styles';
import { CheckCircleIcon, GithubLogo } from './ui/icons';
import { Logo } from './ui/logo';
import { Container } from './ui/typography';

export function SiteFooter() {
  const { locale, t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-gray-50 py-12 lg:py-20 dark:border-dark-900">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="flex w-full flex-col gap-4 lg:w-4/12 xl:w-3/12">
            <Logo href={localize(locale)} />
            <p className="text-sm text-gray-500 dark:text-gray-400">{t.footer.tagline}</p>
            <a
              href={config.github}
              aria-label="GitHub"
              className="w-fit text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              <GithubLogo />
            </a>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              © {year} {config.name}. {t.footer.copyright}
            </p>
          </div>

          <div className="flex w-full flex-col gap-10 lg:flex-row lg:justify-end lg:gap-12 xl:gap-16">
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-12 xl:gap-16">
              {t.footer.sections.map((section) => (
                <div key={section.title} className="flex flex-col gap-4">
                  <p className="font-semibold">{section.title}</p>
                  <ul className="flex flex-col gap-4 text-sm text-gray-500 dark:text-gray-400">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={localize(locale, link.href)}
                          className="transition-colors hover:text-gray-800 dark:hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Newsletter />
          </div>
        </div>
      </Container>
    </footer>
  );
}

function Newsletter() {
  const { t } = useI18n();
  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-col gap-4 lg:max-w-xs">
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{t.footer.newsletterTitle}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{t.footer.newsletterSubtitle}</p>
      </div>
      {done ? (
        <p className="flex items-center gap-2 text-sm font-medium text-green-600 animate-in fade-in slide-in-from-bottom-2 dark:text-green-400">
          <CheckCircleIcon className="h-5 w-5" /> {t.footer.newsletterThanks}
        </p>
      ) : (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input
            type="email"
            required
            placeholder={t.footer.newsletterPlaceholder}
            className={inputClass}
          />
          <Button type="submit">{t.footer.newsletterButton}</Button>
        </form>
      )}
    </div>
  );
}
