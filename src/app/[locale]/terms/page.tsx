import { Metadata } from 'next';
import { resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return buildMetadata({
    locale,
    title: 'Terms of Service',
    description: 'Service terms and booking conditions.',
    path: '/terms'
  });
}

export default function TermsPage() {
  return (
    <div className="section-shell py-16 sm:py-20">
      <h1 className="font-display text-5xl">Terms of Service</h1>
      <p className="mt-6 max-w-3xl text-sm text-charcoal/80">
        Booking approval, deposits, and cancellation details are shared before confirmation.
      </p>
    </div>
  );
}
