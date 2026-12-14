import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import config from '~/config';
import { getDictionary } from '~/i18n';
import { htmlLang, isLocale, locales } from '~/i18n/config';
import { I18nProvider } from '~/i18n/provider';
import { HtmlLang } from '~/components/html-lang';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: { absolute: `${config.name} — ${t.home.heroPill}`, template: `%s · ${config.name}` },
    description: t.home.heroSubtitle.join(' '),
    alternates: { languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/`])) },
  };
}

export default async function LocaleLayout({ children, params }: React.PropsWithChildren<Props>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <I18nProvider locale={locale} dictionary={getDictionary(locale)}>
      <HtmlLang locale={locale} />
      {children}
    </I18nProvider>
  );
}
