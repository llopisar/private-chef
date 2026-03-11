import { Metadata } from 'next';
import { CtaButton } from '@/components/ui/cta-button';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.booking.successTitle} | ${messages.brand.name}`,
    description: messages.booking.successText,
    path: '/booking/success'
  });
}

export default async function BookingSuccessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);

  return (
    <div className="section-shell py-20">
      <article className="surface-card mx-auto max-w-2xl text-center">
        <h1 className="font-display text-5xl">{m.booking.successTitle}</h1>
        <p className="mt-4 text-sm text-charcoal/80">{m.booking.successText}</p>
        <p className="mt-2 text-sm text-charcoal/60">{m.common.responsePromise}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaButton href={`/${locale}`}>{m.nav.home}</CtaButton>
          <CtaButton variant="secondary" href="https://wa.me/351900000000">
            {m.booking.whatsApp}
          </CtaButton>
        </div>
      </article>
    </div>
  );
}
