import { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaButton } from '@/components/ui/cta-button';
import { getMessages, resolveLocale } from '@/lib/i18n';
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
    title: `${messages.experience.title} | ${messages.brand.name}`,
    description: messages.experience.intro,
    path: '/experience'
  });
}

export default async function ExperiencePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);

  return (
    <div className="section-shell py-16 sm:py-20">
      <SectionHeading title={m.experience.title} description={m.experience.intro} />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {m.experience.flow.map((item) => (
          <article key={item} className="surface-card">
            <p className="font-display text-3xl">{item}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="surface-card">
          <h2 className="font-display text-3xl">{m.experience.occasionsTitle}</h2>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            {m.experience.occasions.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>

        <section className="surface-card">
          <h2 className="font-display text-3xl">{m.experience.boundariesTitle}</h2>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            {m.experience.boundaries.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-12">
        <CtaButton href={`/${locale}/booking`}>{m.common.bookNow}</CtaButton>
      </div>
    </div>
  );
}
