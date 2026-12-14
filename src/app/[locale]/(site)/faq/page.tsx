import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { Container, PageHero } from '~/components/ui/typography';
import { FaqItem } from '~/components/faq-item';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = getDictionary((await params).locale);
  return { title: t.faq.title, description: t.faq.subtitle };
}

export default async function FaqPage({ params }: Props) {
  const t = getDictionary((await params).locale);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="my-12 flex flex-col gap-8">
        <PageHero title={t.faq.title} subtitle={t.faq.subtitle} />
        <div className="mx-auto flex w-full max-w-xl flex-col animate-in fade-in slide-in-from-bottom-8 delay-200 duration-700 fill-mode-both">
          {t.faq.items.map((item) => (
            <FaqItem key={item.question} {...item} />
          ))}
        </div>
      </div>
    </Container>
  );
}
