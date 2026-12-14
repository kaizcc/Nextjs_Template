import Link from 'next/link';
import { getDictionary } from '~/i18n';
import { localize, type Locale } from '~/i18n/config';
import { formatDate, getPosts } from '~/lib/content';
import { Container, PageHero } from '~/components/ui/typography';
import { Reveal } from '~/components/reveal';
import { Cover } from './cover';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = getDictionary((await params).locale);
  return { title: t.blog.title, description: t.blog.subtitle };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const posts = getPosts(locale);

  return (
    <Container>
      <div className="my-12 flex flex-col gap-16">
        <PageHero title={t.blog.title} subtitle={t.blog.subtitle} />
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-3 lg:gap-x-12">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 100}>
              <Link href={localize(locale, `/blog/${post.slug}`)} className="group flex flex-col gap-3">
                <Cover
                  seed={post.slug}
                  title={post.title}
                  className="h-56 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/20 dark:group-hover:shadow-white/10"
                />
                <h3 className="px-1 text-2xl leading-snug font-bold group-hover:underline dark:text-white">{post.title}</h3>
                <div className="flex items-center gap-2 px-1 text-sm text-gray-600 dark:text-gray-300">
                  <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                  <span>·</span>
                  <span>
                    {post.readingTime} {t.common.minRead}
                  </span>
                </div>
                <p className="px-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{post.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  );
}
