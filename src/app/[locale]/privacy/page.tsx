import { Metadata } from 'next';
import { resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return buildMetadata({
    locale,
    title: 'Privacy Policy',
    description: 'Privacy and data handling policy.',
    path: '/privacy'
  });
}

export default function PrivacyPage() {
  return (
    <div className="section-shell py-16 sm:py-20">
      <h1 className="font-display text-5xl">Privacy Policy</h1>
      <p className="mt-6 max-w-3xl text-sm text-charcoal/80">
        Booking requests are used only to contact you regarding your dining inquiry.
      </p>
    </div>
  );
}
