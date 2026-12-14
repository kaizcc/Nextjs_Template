import Link from 'next/link';
import { notFound } from 'next/navigation';
import config from '~/config';
import { getDictionary } from '~/i18n';
import { locales, localize, type Locale } from '~/i18n/config';
import { getAllDocs, getDoc, type DocNode } from '~/lib/content';
import { cn } from '~/lib/cn';
import { CodeCopy } from '~/components/code-copy';
import { Toc } from '~/components/toc';
import { ChevronLeftIcon, ChevronRightIcon } from '~/components/ui/icons';
import { Heading, SubHeading } from '~/components/ui/typography';
import { DocsCards } from '../docs-cards';

type Props = { params: Promise<{ locale: Locale; slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getAllDocs(locale).map((d) => ({ locale, slug: d.slug.split('/') })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const doc = getDoc(locale, slug.map(decodeURIComponent).join('/'));
  return doc ? { title: doc.node.title, description: doc.node.description } : {};
}

export default async function DocPage({ params }: Props) {
  const { locale, slug } = await params;
  const doc = getDoc(locale, slug.map(decodeURIComponent).join('/'));
  if (!doc) notFound();
  const t = getDictionary(locale);

  return (
    <div className="flex gap-12">
      <article key={doc.node.slug} className="min-w-0 flex-1 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500 lg:px-12">
        <div className="mb-8 flex flex-col gap-2">
          <Heading type={1}>{doc.node.title}</Heading>
          {doc.node.description && <SubHeading>{doc.node.description}</SubHeading>}
        </div>

        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <CodeCopy />

        {doc.node.children.length > 0 && (
          <div className="mt-12">
            <DocsCards nodes={doc.node.children} locale={locale} cta={t.common.getStarted} />
          </div>
        )}

        <a
          href={`${config.github}/blob/main/${doc.sourcePath}`}
          className="mt-12 inline-block text-sm font-medium text-gray-500 underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {t.common.editOnGithub}
        </a>

        <div className="mt-6 flex flex-col gap-4 border-t border-gray-100 pt-8 md:flex-row dark:border-dark-800">
          <PageLink node={doc.prev} locale={locale} label={t.common.previous} dir="prev" />
          <PageLink node={doc.next} locale={locale} label={t.common.next} dir="next" />
        </div>
      </article>

      <aside className="sticky top-(--header-height) hidden h-fit w-56 shrink-0 py-10 xl:block">
        <Toc items={doc.toc} />
      </aside>
    </div>
  );
}

function PageLink({ node, locale, label, dir }: { node: DocNode | null; locale: Locale; label: string; dir: 'prev' | 'next' }) {
  if (!node) return <div className="hidden w-full md:block" />;
  return (
    <Link
      href={localize(locale, `/docs/${node.slug}`)}
      className={cn(
        'group flex w-full items-center gap-6 rounded-xl p-6 font-medium ring-2 ring-gray-100 transition-all hover:bg-gray-50 hover:ring-gray-300 dark:hover:ring-dark-700 dark:ring-dark-800 dark:hover:bg-dark-900/50',
        dir === 'next' ? 'justify-end text-right' : 'justify-start',
      )}
    >
      {dir === 'prev' && <ChevronLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-1" />}
      <span className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-gray-500 uppercase dark:text-gray-400">{label}</span>
        <span>{node.title}</span>
      </span>
      {dir === 'next' && <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
    </Link>
  );
}
