'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import { cn } from '~/lib/cn';
import { Button } from './ui/button';
import { iconButtonClass } from './ui/styles';
import { Dropdown, DropdownItem, DropdownSeparator } from './ui/dropdown';
import { Bars3Icon, ChevronRightIcon } from './ui/icons';
import { Logo } from './ui/logo';
import { Container } from './ui/typography';
import { ThemeToggle } from './theme-toggle';
import { LanguageSwitcher } from './language-switcher';

function useNavLinks() {
  const { locale, t } = useI18n();
  return [
    { label: t.nav.blog, href: localize(locale, '/blog') },
    { label: t.nav.docs, href: localize(locale, '/docs') },
    { label: t.nav.pricing, href: localize(locale, '/pricing') },
    { label: t.nav.faq, href: localize(locale, '/faq') },
  ];
}

export function SiteHeader() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const links = useNavLinks();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 h-(--header-height) border-b transition-colors duration-300',
        scrolled
          ? 'border-gray-100 bg-background/80 backdrop-blur-lg dark:border-dark-800/70'
          : 'border-transparent bg-background',
      )}
    >
      <Container className="flex h-full items-center justify-between">
        <div className="lg:w-4/12">
          <Logo href={localize(locale)} />
        </div>

        <nav className="hidden justify-center lg:flex lg:w-4/12">
          <ul className="flex items-center gap-0.5">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex rounded-md px-2.5 py-1 text-sm font-semibold transition-colors active:translate-y-px',
                      active
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1.5 lg:w-4/12 lg:flex-none">
          <LanguageSwitcher />
          <ThemeToggle />

          <div className="ml-1.5 hidden gap-2 lg:flex">
            <Button size="sm" variant="ghost" href={localize(locale, '/auth/sign-in')}>
              {t.common.signIn}
            </Button>
            <Button size="sm" href={localize(locale, '/auth/sign-up')}>
              {t.common.signUp}
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </div>

          <div className="lg:hidden">
            <Dropdown
              label={t.common.openMenu}
              triggerClassName={iconButtonClass}
              trigger={<Bars3Icon className="h-5 w-5" />}
              contentClassName="w-48"
            >
              {links.map((link) => (
                <DropdownItem key={link.href} href={link.href}>
                  {link.label}
                </DropdownItem>
              ))}
              <DropdownSeparator />
              <DropdownItem href={localize(locale, '/auth/sign-in')}>{t.common.signIn}</DropdownItem>
              <DropdownItem href={localize(locale, '/auth/sign-up')}>{t.common.signUp}</DropdownItem>
            </Dropdown>
          </div>
        </div>
      </Container>
    </header>
  );
}
