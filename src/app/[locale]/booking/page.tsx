import { Metadata } from 'next';
import { BookingForm } from '@/components/booking/booking-form';
import { SectionHeading } from '@/components/ui/section-heading';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.booking.title} | ${messages.brand.name}`,
    description: messages.booking.intro,
    path: '/booking'
  });
}

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);

  return (
    <div className="section-shell py-16 sm:py-20">
      <SectionHeading title={m.booking.title} description={m.booking.intro} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <BookingForm locale={locale} messages={m} />
        <aside className="surface-card">
          <h3 className="font-display text-3xl">{m.booking.sidebarTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            {m.booking.sidebarPoints.map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
