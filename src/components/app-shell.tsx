'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import config from '~/config';
import { cn } from '~/lib/cn';
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from './ui/dropdown';
import {
  AdjustmentsIcon,
  ArrowLeftCircleIcon,
  ArrowRightCircleIcon,
  Bars3Icon,
  CheckIcon,
  ChevronDownIcon,
  SignOutIcon,
  SquaresIcon,
} from './ui/icons';
import { LogoMark } from './ui/logo';
import { iconButtonClass } from './ui/styles';
import { LanguageSwitcher } from './language-switcher';
import { ThemeToggle } from './theme-toggle';

const SIDEBAR_KEY = 'sidebar-collapsed';

function useAppLinks() {
  const { locale, t } = useI18n();
  const pathname = usePathname().replace(/\/$/, '');
  const links = [
    { href: localize(locale, '/dashboard'), label: t.dashboard.title, Icon: SquaresIcon, end: true },
    { href: localize(locale, '/dashboard/settings'), label: t.dashboard.settings, Icon: AdjustmentsIcon },
  ];
  return links.map((l) => ({ ...l, active: l.end ? pathname === l.href : pathname.startsWith(l.href) }));
}

export function AppShell({ children }: React.PropsWithChildren) {
  // Collapsed (icon-only) by default, like the reference app.
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    setCollapsed(localStorage.getItem(SIDEBAR_KEY) !== '0');
  }, []);

  const toggle = () => {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? '0' : '1');
    setCollapsed(!collapsed);
  };

  return (
    <div className="min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={toggle} />
      <div
        className={cn(
          'flex min-h-screen flex-col transition-[padding] duration-300 motion-reduce:transition-none',
          collapsed ? 'lg:pl-20' : 'lg:pl-64',
        )}
      >
        <TopBar />
        <main className="flex-1 px-5 pt-6 pb-24 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { locale, t } = useI18n();
  const links = useAppLinks();

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-gray-100 bg-background py-4 transition-[width] duration-300 motion-reduce:transition-none lg:flex dark:border-dark-800',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <Link href={localize(locale)} className={cn('mb-6 flex h-8 items-center gap-2.5 px-6', collapsed && 'justify-center px-0')}>
        <LogoMark className="h-8 w-8 shrink-0" />
        {!collapsed && <span className="truncate font-bold animate-in fade-in duration-500">{config.name}</span>}
      </Link>

      <nav className={cn('flex flex-1 flex-col gap-1.5', collapsed ? 'items-center px-3' : 'px-4')}>
        {links.map(({ href, label, Icon, active }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'group relative flex items-center rounded-lg text-sm transition-colors duration-150',
              collapsed ? 'justify-center p-3' : 'gap-3 px-3 py-2.5',
              active
                ? 'bg-gray-100 font-medium text-foreground dark:bg-dark-800'
                : 'text-gray-500 hover:bg-gray-50 hover:text-foreground dark:text-gray-400 dark:hover:bg-dark-900',
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {collapsed ? (
              <span className="pointer-events-none absolute left-full z-50 ml-3 rounded-md bg-foreground px-2.5 py-1 text-xs whitespace-nowrap text-background opacity-0 shadow-lg transition-all group-hover:ml-4 group-hover:opacity-100">
                {label}
              </span>
            ) : (
              <span className="truncate">{label}</span>
            )}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        aria-label={collapsed ? t.dashboard.expand : t.dashboard.collapse}
        title={collapsed ? t.dashboard.expand : t.dashboard.collapse}
        onClick={onToggle}
        className={cn(
          'flex cursor-pointer items-center gap-3 text-sm text-gray-500 transition-colors hover:text-foreground dark:text-gray-400',
          collapsed ? 'justify-center' : 'px-7',
        )}
      >
        {collapsed ? <ArrowRightCircleIcon className="h-6 w-6" /> : <ArrowLeftCircleIcon className="h-6 w-6" />}
        {!collapsed && t.dashboard.collapse}
      </button>
    </aside>
  );
}

function TopBar() {
  const { t } = useI18n();
  const links = useAppLinks();
  const current = links.find((l) => l.active) ?? links[0];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-100 bg-background/80 px-4 backdrop-blur-lg sm:gap-4 lg:px-8 dark:border-dark-800">
      <div className="lg:hidden">
        <Dropdown
          label={t.common.openMenu}
          align="start"
          triggerClassName={iconButtonClass}
          trigger={<Bars3Icon className="h-5 w-5" />}
        >
          {links.map(({ href, label, Icon, active }) => (
            <DropdownItem key={href} href={href} active={active}>
              <Icon className="h-4 w-4" /> {label}
            </DropdownItem>
          ))}
        </Dropdown>
      </div>

      <OrganizationSelector />

      <div key={current.href} className="hidden items-center gap-2 font-medium animate-in fade-in slide-in-from-left-2 duration-300 sm:flex">
        <current.Icon className="h-5 w-5" />
        {current.label}
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <span className="hidden rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-600 sm:inline dark:bg-green-500/10 dark:text-green-500">
          {t.dashboard.freePlan}
        </span>
        <LanguageSwitcher />
        <ThemeToggle />
        <ProfileMenu />
      </div>
    </header>
  );
}

const ORGS = ['Acme Inc.', 'Globex', 'Initech'];

function OrganizationSelector() {
  const { t } = useI18n();
  const [org, setOrg] = useState(0);
  const name = org === 0 ? t.dashboard.organization : ORGS[org];

  return (
    <Dropdown
      label={t.dashboard.org.title}
      align="start"
      contentClassName="w-56"
      triggerClassName="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 text-sm transition-colors hover:bg-accent aria-expanded:bg-accent dark:border-dark-700"
      trigger={
        <>
          <span className="max-w-32 truncate">{name}</span>
          <ChevronDownIcon className="h-3.5 w-3.5" />
        </>
      }
    >
      <DropdownLabel>{t.dashboard.org.title}</DropdownLabel>
      {ORGS.map((o, i) => (
        <DropdownItem key={o} active={i === org} onSelect={() => setOrg(i)}>
          <span className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 text-xs font-semibold dark:bg-dark-800">
            {o[0]}
          </span>
          <span className="flex-1">{i === 0 ? t.dashboard.organization : o}</span>
          {i === org && <CheckIcon className="h-4 w-4" />}
        </DropdownItem>
      ))}
    </Dropdown>
  );
}

function ProfileMenu() {
  const { locale, t } = useI18n();
  return (
    <Dropdown
      label="Account"
      contentClassName="w-56"
      triggerClassName="flex cursor-pointer items-center gap-1 rounded-full"
      trigger={
        <>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
            J
          </span>
          <ChevronDownIcon className="hidden h-3.5 w-3.5 sm:block" />
        </>
      }
    >
      <div className="flex flex-col px-2 py-1.5">
        <span className="text-sm font-medium">John Doe</span>
        <span className="truncate text-xs text-gray-500 dark:text-gray-400">john@example.com</span>
      </div>
      <DropdownSeparator />
      <DropdownItem href={localize(locale, '/dashboard')}>
        <SquaresIcon className="h-4 w-4" /> {t.dashboard.title}
      </DropdownItem>
      <DropdownItem href={localize(locale, '/dashboard/settings')}>
        <AdjustmentsIcon className="h-4 w-4" /> {t.dashboard.settings}
      </DropdownItem>
      <DropdownSeparator />
      <DropdownItem href={localize(locale)}>
        <SignOutIcon className="h-4 w-4" /> {t.common.signOut}
      </DropdownItem>
    </Dropdown>
  );
}

/** Title + description at the top of a dashboard page. */
export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 duration-500">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="text-gray-500 dark:text-gray-400">{description}</p>}
    </div>
  );
}
