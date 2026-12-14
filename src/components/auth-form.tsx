'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useI18n } from '~/i18n/provider';
import { localize } from '~/i18n/config';
import { inputClass } from './ui/styles';
import { Button, Spinner } from './ui/button';
import { GithubLogo, GoogleLogo } from './ui/icons';


const providers = [
  { key: 'google', label: 'Google', Logo: GoogleLogo },
  { key: 'github', label: 'GitHub', Logo: GithubLogo },
];

/** Purely visual auth form (layout of the reference): fakes loading, then opens the dashboard. */
export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const signUp = mode === 'sign-up';

  const fakeAuth = (key: string) => {
    setLoading(key);
    setTimeout(() => router.push(localize(locale, '/dashboard')), 900);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="text-center text-xl font-medium">{signUp ? t.auth.signUpHeading : t.auth.signInHeading}</h1>

      <div className="flex flex-col gap-2">
        {providers.map(({ key, label, Logo }) => (
          <button
            key={key}
            type="button"
            onClick={() => fakeAuth(key)}
            className="relative flex h-10 cursor-pointer items-center justify-center rounded-md border border-input text-sm font-medium transition-colors hover:bg-accent active:translate-y-px"
          >
            <span className="absolute left-3.5">
              {loading === key ? <Spinner className="h-5 w-5" /> : <Logo className="h-5 w-5" />}
            </span>
            {(signUp ? t.auth.signUpWith : t.auth.signInWith).replace('{provider}', label)}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">{t.auth.orContinueWithEmail}</p>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          fakeAuth('email');
        }}
      >
        <label className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
          {t.auth.email}
          <input required type="email" autoComplete="email" placeholder="your@email.com" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
          {t.auth.password}
          <input required type="password" autoComplete={signUp ? 'new-password' : 'current-password'} className={inputClass} />
        </label>
        {signUp ? (
          <label className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
            {t.auth.repeatPassword}
            <input required type="password" autoComplete="new-password" className={inputClass} />
          </label>
        ) : (
          <a href="#" className="-mt-1 w-fit text-sm text-gray-500 hover:underline dark:text-gray-400">
            {t.auth.forgotPassword}
          </a>
        )}
        <Button type="submit" block className="mt-2" loading={loading === 'email'}>
          {signUp ? t.common.signUp : t.common.signIn}
        </Button>
        <p className="text-center text-xs text-gray-500 dark:text-gray-400">{signUp ? t.auth.terms : t.auth.demoNote}</p>
      </form>

      <p className="text-center text-sm">
        {signUp ? t.auth.haveAccount : t.auth.noAccount}{' '}
        <Link href={localize(locale, signUp ? '/auth/sign-in' : '/auth/sign-up')} className="font-medium underline-offset-4 hover:underline">
          {signUp ? t.common.signIn : t.common.signUp}
        </Link>
      </p>
    </div>
  );
}

