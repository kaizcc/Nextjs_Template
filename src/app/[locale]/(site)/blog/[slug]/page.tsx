import { notFound } from 'next/navigation';
import { getDictionary } from '~/i18n';
import { locales, type Locale } from '~/i18n/config';
import { formatDate, getPost, getPosts } from '~/lib/content';
import { CodeCopy } from '~/components/code-copy';
import { Container, Heading, SubHeading } from '~/components/ui/typography';
import { Cover } from '../cover';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getPosts(locale).map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const data = getPost(locale, slug);
  if (!data) return {};
  const { title, description, date } = data.post;
  return { title, description, openGraph: { title, description, type: 'article', publishedTime: date } };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const data = getPost(locale, slug);
  if (!data) notFound();
  const { post, html } = data;
  const t = getDictionary(locale);

  return (
    <Container>
      <article className="mx-auto my-12 flex max-w-2xl flex-col gap-8">
        <header className="flex flex-col gap-4 animate-in fade-in slide-in-from-top-8 duration-700">
          <Heading type={1}>{post.title}</Heading>
          <SubHeading>{post.description}</SubHeading>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <span>·</span>
            <span>
              {post.readingTime} {t.common.minRead}
            </span>
          </div>
        </header>
        <Cover seed={post.slug} title="" className="h-72 animate-in fade-in zoom-in-95 delay-200 duration-700 fill-mode-both" />
        <div className="prose animate-in fade-in slide-in-from-bottom-4 delay-300 duration-700 fill-mode-both" dangerouslySetInnerHTML={{ __html: html }} />
        <CodeCopy />
      </article>
    </Container>
  );
}
