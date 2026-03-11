import { Metadata } from 'next';
import { MenuCard } from '@/components/sections/menu-card';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaButton } from '@/components/ui/cta-button';
import { siteContent } from '@/content/site';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.menus.title} | ${messages.brand.name}`,
    description: messages.menus.intro,
    path: '/menus'
  });
}

export default async function MenusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);
  const content = siteContent[locale];

  return (
    <div className="section-shell py-16 sm:py-20">
      <SectionHeading title={m.menus.title} description={m.menus.intro} />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {content.menuTiers.map((tier) => (
          <MenuCard key={tier.id} tier={tier} />
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <section className="surface-card">
          <h3 className="font-display text-3xl">{m.menus.addonsTitle}</h3>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
            {m.menus.addons.map((addon) => (
              <li key={addon}>- {addon}</li>
            ))}
          </ul>
        </section>
        <section className="surface-card">
          <h3 className="font-display text-3xl">Dietary & Policy</h3>
          <p className="mt-4 text-sm text-charcoal/80">{m.menus.dietary}</p>
        </section>
      </div>

      <div className="mt-12">
        <CtaButton href={`/${locale}/booking`}>{m.common.bookNow}</CtaButton>
      </div>
    </div>
  );
}
