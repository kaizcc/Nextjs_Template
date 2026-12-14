import { getDictionary } from '~/i18n';
import type { Locale } from '~/i18n/config';
import { Container, PageHero } from '~/components/ui/typography';
import { PricingTable } from '~/components/pricing-table';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = getDictionary((await params).locale);
  return { title: t.pricing.title, description: t.pricing.subtitle };
}

export default async function PricingPage({ params }: Props) {
  const t = getDictionary((await params).locale);
  return (
    <Container>
      <div className="my-12 flex flex-col gap-16">
        <PageHero title={t.pricing.title} subtitle={t.pricing.subtitle} />
        <div className="animate-in fade-in slide-in-from-bottom-8 delay-200 duration-700 fill-mode-both">
          <PricingTable />
        </div>
      </div>
    </Container>
  );
}
