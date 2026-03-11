import Link from 'next/link';
import { Locale } from '@/lib/locales';
import { localePath, navRoute } from '@/lib/routes';
import { Messages } from '@/lib/i18n';

export function Footer({ locale, messages }: { locale: Locale; messages: Messages }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-sand/40 bg-gradient-to-b from-ember to-charcoal text-ivory">
      <div className="section-shell grid gap-8 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl">{messages.brand.name}</p>
          <p className="mt-2 text-sm text-ivory/70">{messages.brand.tagline}</p>
        </div>

        <div className="text-sm text-ivory/80">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-sand">{messages.common.contact}</p>
          <p>hello@privatesushi.example</p>
          <p>+351 900 000 000</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-sand">{messages.common.serviceArea}</p>
          <p>Lisbon, Cascais, Oeiras</p>
        </div>

        <div className="text-sm text-ivory/80">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-sand">{messages.common.legal}</p>
          <div className="space-y-1">
            <Link href={localePath(locale, '/privacy')}>{messages.common.privacy}</Link>
            <Link href={localePath(locale, '/terms')}>{messages.common.terms}</Link>
            <Link href={localePath(locale, navRoute.booking)}>{messages.common.bookNow}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-4 text-center text-xs text-ivory/60">
        {year} {messages.brand.name}
      </div>
    </footer>
  );
}
