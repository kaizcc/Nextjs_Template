import { Logo } from '~/components/ui/logo';
import { LanguageSwitcher } from '~/components/language-switcher';
import { ThemeToggle } from '~/components/theme-toggle';

export default async function AuthLayout({
  children,
  params,
}: React.PropsWithChildren<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12 lg:gap-12 lg:bg-gray-50 dark:lg:bg-background">
      <div className="absolute top-4 right-4 flex gap-1">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <div className="flex w-full flex-col items-center gap-6 animate-in fade-in slide-in-from-top-8 duration-1000 lg:gap-12">
        <Logo href={`/${locale}/`} />
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white px-2 py-1 md:max-w-md md:border md:px-8 md:py-8 md:shadow-xl dark:bg-background dark:shadow-[0_0_1200px_0_var(--glow)] dark:md:border-dark-800">
          {children}
        </div>
      </div>
    </div>
  );
}
