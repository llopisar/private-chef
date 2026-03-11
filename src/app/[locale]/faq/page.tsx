import { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteContent } from '@/content/site';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.faq.title} | ${messages.brand.name}`,
    description: messages.faq.intro,
    path: '/faq'
  });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);
  const content = siteContent[locale];

  return (
    <div className="section-shell py-16 sm:py-20">
      <SectionHeading title={m.faq.title} description={m.faq.intro} />
      <div className="mt-10 space-y-4">
        {content.faqs.map((faq) => (
          <details key={faq.id} className="surface-card group">
            <summary className="cursor-pointer list-none font-semibold text-charcoal">{faq.question}</summary>
            <p className="mt-3 text-sm text-charcoal/80">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
