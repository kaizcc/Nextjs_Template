import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { getDocsTree } from '~/lib/content';
import { PageHero } from '~/components/ui/typography';
import { DocsCards } from './docs-cards';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = getDictionary((await params).locale);
  return { title: t.docs.title, description: t.docs.subtitle };
}

export default async function DocsIndexPage({ params }: Props) {
  const { locale } = await params;
  const t = getDictionary(locale);
  return (
    <div className="my-12 flex flex-col gap-16 lg:pl-12">
      <PageHero title={t.docs.title} subtitle={t.docs.subtitle} />
      <DocsCards nodes={getDocsTree(locale)} locale={locale} cta={t.common.getStarted} />
    </div>
  );
}
