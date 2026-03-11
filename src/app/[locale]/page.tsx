import Image from 'next/image';
import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/hero-section';
import { SectionHeading } from '@/components/ui/section-heading';
import { TrustBadgeRow } from '@/components/sections/trust-badge-row';
import { TimelineSteps } from '@/components/sections/timeline-steps';
import { CtaButton } from '@/components/ui/cta-button';
import { TestimonialCard } from '@/components/sections/testimonial-card';
import { Reveal } from '@/components/ui/reveal';
import { siteContent } from '@/content/site';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { Locale } from '@/lib/locales';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: messages.seo.defaultTitle,
    description: messages.seo.defaultDescription,
    path: ''
  });
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);
  const content = siteContent[locale as Locale];

  return (
    <>
      <HeroSection
        locale={locale}
        title={messages.home.heroTitle}
        subtitle={messages.home.heroSubtitle}
        primaryLabel={messages.common.bookNow}
        secondaryLabel={messages.common.viewGallery}
        heroImage={content.heroImage}
      />

      <section className="section-shell py-16 sm:py-20">
        <Reveal>
          <SectionHeading title={messages.home.pillarsTitle} />
        </Reveal>
        <div className="mt-8">
          <TrustBadgeRow items={messages.home.pillars} />
        </div>
      </section>

      <section className="section-shell py-6 sm:py-12">
        <Reveal>
          <SectionHeading title={messages.home.stepsTitle} />
        </Reveal>
        <div className="mt-8">
          <TimelineSteps steps={messages.home.steps} />
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <Reveal>
          <SectionHeading title={messages.gallery.title} description={messages.gallery.intro} />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {content.gallery.slice(0, 3).map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <article className="group overflow-hidden rounded-2xl border border-sand/60 bg-white/70 shadow-float transition duration-300 hover:-translate-y-1">
                <div className="relative h-52">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width:1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-2xl">{item.title}</p>
                  <p className="text-sm text-charcoal/75">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <Reveal>
          <SectionHeading title={messages.home.testimonialsTitle} />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {content.testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 100}>
              <TestimonialCard testimonial={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-sand/60 bg-charcoal p-8 text-ivory sm:p-12">
            <SectionHeading title={messages.home.finalCtaTitle} description={messages.home.finalCtaText} light />
            <div className="mt-8">
              <CtaButton href={`/${locale}/booking`}>{messages.common.bookNow}</CtaButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
