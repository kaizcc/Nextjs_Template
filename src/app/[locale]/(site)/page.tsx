import { getDictionary } from '~/i18n';
import { localize, type Locale } from '~/i18n/config';
import { Button } from '~/components/ui/button';
import { Container, Divider, Heading, Pill, SubHeading } from '~/components/ui/typography';
import {
  BoltIcon,
  ChevronRightIcon,
  CubeIcon,
  DocumentIcon,
  GlobeIcon,
  MoonIcon,
  PaintBrushIcon,
} from '~/components/ui/icons';
import { DashboardMockup, SignInMockup, WindowShowcase } from '~/components/mockups';
import { PricingTable } from '~/components/pricing-table';
import { Reveal } from '~/components/reveal';

const featureIcons = [BoltIcon, GlobeIcon, MoonIcon, PaintBrushIcon, CubeIcon, DocumentIcon];

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const signUp = localize(locale, '/auth/sign-up');

  return (
    <div className="flex flex-col gap-16 overflow-x-clip">
      {/* Hero */}
      <Container>
        <div className="mx-auto my-12 flex flex-1 flex-col items-center justify-center animate-in fade-in slide-in-from-top-12 duration-1000 lg:my-16">
          <div className="flex w-full flex-col items-center gap-8">
            <Pill>{t.home.heroPill}</Pill>

            <h1 className="flex flex-col text-center font-heading text-4xl font-medium text-gray-500 md:text-5xl xl:text-7xl 2xl:text-[5.2rem] dark:text-white">
              <span>{t.home.heroTitle[0]}</span>
              <span className="bg-gradient-to-br from-gray-950 via-gray-700 to-gray-400 bg-clip-text leading-[1.2] text-transparent dark:from-white dark:via-gray-300 dark:to-gray-600">
                {t.home.heroTitle[1]}
              </span>
            </h1>

            <SubHeading className="text-center">
              {t.home.heroSubtitle.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </SubHeading>

            <div className="flex flex-col items-center gap-4">
              <Button
                variant="custom"
                size="lg"
                round
                href={signUp}
                className="bg-primary text-primary-foreground shadow-2xl shadow-black/20 transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-black/40 dark:shadow-white/10 dark:hover:shadow-white/25"
              >
                {t.common.getStarted}
                <ChevronRightIcon className="h-4 w-4 animate-in fade-in zoom-in slide-in-from-left-8 delay-1000 duration-1000 fill-mode-both" />
              </Button>
              <span className="text-xs text-gray-500 dark:text-gray-400">{t.home.heroNote}</span>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-5xl justify-center py-12 animate-in fade-in slide-in-from-top-16 delay-300 duration-1000 fill-mode-both">
          <div className="glow w-full overflow-hidden rounded-2xl border border-gray-200 animate-in fade-in zoom-in-50 delay-300 duration-1000 ease-out fill-mode-both dark:border-dark-800">
            <DashboardMockup t={t} locale={locale} />
          </div>
        </div>
      </Container>

      {/* Features */}
      <Container>
        <div className="flex flex-col items-center justify-center gap-24 py-16">
          <Reveal className="flex max-w-3xl flex-col items-center gap-8 text-center">
            <Pill>{t.home.featuresPill}</Pill>
            <div className="flex flex-col gap-2.5">
              <Heading type={2}>{t.home.featuresTitle}</Heading>
              <SubHeading as="h3">{t.home.featuresSubtitle}</SubHeading>
            </div>
          </Reveal>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {t.home.features.map((feature, i) => {
              const Icon = featureIcons[i];
              return (
                <Reveal key={feature.title} delay={(i % 3) * 120} className="group flex flex-col gap-2">
                  <div className="flex">
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg dark:border-dark-800 dark:bg-background dark:group-hover:shadow-white/5">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold">{feature.title}</h4>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{feature.description}</div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>

      {/* Showcases */}
      <Container>
        <div className="flex flex-col gap-24">
          <Showcase
            title={t.home.showcaseAuth.title}
            subtitle={t.home.showcaseAuth.subtitle}
            body={t.home.showcaseAuth.body}
            cta={t.common.getStarted}
            href={localize(locale, '/auth/sign-in')}
            visual={<SignInMockup t={t} />}
          />
          <Showcase
            reverse
            title={t.home.showcaseDashboard.title}
            subtitle={t.home.showcaseDashboard.subtitle}
            body={t.home.showcaseDashboard.body}
            cta={t.common.getStarted}
            href={localize(locale, '/dashboard')}
            visual={
              <WindowShowcase>
                <DashboardMockup compact t={t} locale={locale} />
              </WindowShowcase>
            }
          />
        </div>
      </Container>

      <Divider className="mt-8" />

      {/* Pricing */}
      <Container>
        <div className="flex flex-col items-center justify-center gap-16 py-16">
          <Reveal className="flex flex-col items-center gap-8 text-center">
            <Pill>{t.home.pricingPill}</Pill>
            <div className="flex flex-col gap-2.5">
              <Heading type={2}>{t.home.pricingTitle}</Heading>
              <SubHeading>{t.home.pricingSubtitle}</SubHeading>
            </div>
          </Reveal>
          <Reveal className="w-full">
            <PricingTable />
          </Reveal>
        </div>
      </Container>
    </div>
  );
}

function Showcase({
  title,
  subtitle,
  body,
  cta,
  href,
  visual,
  reverse,
}: {
  title: string;
  subtitle: string;
  body: string;
  cta: string;
  href: string;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-between gap-12 lg:gap-24 ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
      <Reveal className="flex w-full flex-col gap-8 lg:w-6/12">
        <div className="flex flex-col gap-4">
          <Heading type={2}>{title}</Heading>
          <SubHeading as="h3">{subtitle}</SubHeading>
        </div>
        <p className="text-gray-700 dark:text-gray-300">{body}</p>
        <div>
          <Button round variant="outline" href={href}>
            {cta}
            <ChevronRightIcon className="h-3 w-3" />
          </Button>
        </div>
      </Reveal>
      <Reveal delay={150} className="flex w-full lg:w-6/12">
        {visual}
      </Reveal>
    </div>
  );
}
