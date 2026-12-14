'use client';

import { useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { cn } from '~/lib/cn';
import { LanguageSegmented } from './language-switcher';
import { PricingTable } from './pricing-table';
import { ThemeSegmented } from './theme-toggle';
import { inputClass } from './ui/styles';
import { Button } from './ui/button';
import { CheckCircleIcon } from './ui/icons';

const TABS = ['profile', 'organization', 'subscription'] as const;
type Tab = (typeof TABS)[number];


/** Settings with bordered tabs, modelled on the reference app (all visual). */
export function SettingsTabs() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>('profile');

  return (
    <div className="flex flex-col gap-8">
      <nav className="flex gap-1 border-b border-gray-100 lg:gap-3 dark:border-dark-800">
        {TABS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={cn(
              '-mb-px cursor-pointer border-b-2 px-2.5 pb-3 text-sm font-medium transition-colors',
              tab === key
                ? 'border-foreground text-foreground'
                : 'border-transparent text-gray-500 hover:text-foreground dark:text-gray-400',
            )}
          >
            {t.dashboard.tabs[key]}
          </button>
        ))}
      </nav>

      <div key={tab} className="flex max-w-3xl flex-col gap-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
        {tab === 'profile' && <ProfilePanel />}
        {tab === 'organization' && <OrganizationPanel />}
        {tab === 'subscription' && <SubscriptionPanel />}
      </div>
    </div>
  );
}

function SettingsTile({ title, description, children }: React.PropsWithChildren<{ title: string; description: string }>) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-medium">{title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <div className="rounded-xl border border-gray-100 p-5 lg:p-6 dark:border-dark-800">{children}</div>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      <input className={inputClass} {...props} />
    </label>
  );
}

/** A form that fakes saving, then shows a success message. */
function FakeForm({ submit, saved, children }: React.PropsWithChildren<{ submit: string; saved: string }>) {
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle');
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setState('saving');
        setTimeout(() => setState('saved'), 700);
        setTimeout(() => setState('idle'), 3000);
      }}
    >
      {children}
      <div className="flex items-center gap-4">
        <Button type="submit" loading={state === 'saving'}>
          {submit}
        </Button>
        {state === 'saved' && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-green-600 animate-in fade-in slide-in-from-left-2 dark:text-green-500">
            <CheckCircleIcon className="h-5 w-5" /> {saved}
          </span>
        )}
      </div>
    </form>
  );
}

function ProfilePanel() {
  const { t } = useI18n();
  const p = t.dashboard.profile;
  return (
    <>
      <SettingsTile title={p.title} description={p.description}>
        <FakeForm submit={p.save} saved={p.saved}>
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-2xl font-semibold text-background">
              J
            </span>
          </div>
          <Field label={p.displayName} defaultValue="John Doe" />
          <Field label={p.email} type="email" defaultValue="john@example.com" />
        </FakeForm>
      </SettingsTile>
      <SettingsTile title={p.appearance} description={p.appearanceDescription}>
        <div className="flex flex-col items-start gap-4">
          <ThemeSegmented />
          <LanguageSegmented />
        </div>
      </SettingsTile>
    </>
  );
}

const MEMBERS = [
  ['John Doe', 'john@example.com', 'owner'],
  ['Jane Cooper', 'jane@example.com', 'admin'],
  ['Wade Warren', 'wade@example.com', 'member'],
] as const;

function OrganizationPanel() {
  const { t } = useI18n();
  const o = t.dashboard.org;
  return (
    <>
      <SettingsTile title={o.title} description={o.description}>
        <FakeForm submit={o.save} saved={t.dashboard.profile.saved}>
          <Field label={o.name} defaultValue={t.dashboard.organization} />
        </FakeForm>
      </SettingsTile>
      <SettingsTile title={o.members} description={o.membersDescription}>
        <div className="flex flex-col gap-5">
          <ul className="flex flex-col divide-y divide-gray-100 dark:divide-dark-800">
            {MEMBERS.map(([name, email, role]) => (
              <li key={email} className="flex items-center gap-3 py-3 first:pt-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold dark:bg-dark-800">
                  {name[0]}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{name}</span>
                  <span className="truncate text-xs text-gray-500 dark:text-gray-400">{email}</span>
                </span>
                <span
                  className={cn(
                    'rounded-md px-2 py-1 text-xs font-medium',
                    role === 'owner' ? 'bg-foreground text-background' : 'bg-gray-100 text-gray-600 dark:bg-dark-800 dark:text-gray-300',
                  )}
                >
                  {o.roles[role]}
                </span>
              </li>
            ))}
          </ul>
          <div>
            <Button variant="outline">{o.invite}</Button>
          </div>
        </div>
      </SettingsTile>
    </>
  );
}

function SubscriptionPanel() {
  const { t } = useI18n();
  return (
    <>
      <SettingsTile title={t.dashboard.plan.title} description={t.dashboard.plan.description}>
        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl font-bold">{t.dashboard.freePlan}</span>
          <CheckCircleIcon className="h-6 w-6 text-green-600 dark:text-green-500" />
        </div>
      </SettingsTile>
      <div className="-mx-1">
        <PricingTable />
      </div>
    </>
  );
}
