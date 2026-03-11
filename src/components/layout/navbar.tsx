import Link from 'next/link';
import { Locale } from '@/lib/locales';
import { localePath, navRoute } from '@/lib/routes';
import { Messages } from '@/lib/i18n';
import { LocaleSwitcher } from '@/components/layout/locale-switcher';

export function Navbar({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <header className="sticky top-0 z-40 border-b border-sand/50 bg-pearl/85 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          <Link href={localePath(locale)} className="font-display text-2xl leading-none text-charcoal sm:text-3xl">
            {messages.brand.name}
          </Link>
          <span className="hidden border-l border-sand pl-4 text-xs uppercase tracking-[0.2em] text-charcoal/60 lg:inline">
            Omakase at Home
          </span>
        </div>

        <nav className="hidden items-center gap-5 text-sm text-charcoal/80 lg:flex">
          <Link href={localePath(locale, navRoute.experience)} className="hover:text-charcoal">{messages.nav.experience}</Link>
          <Link href={localePath(locale, navRoute.menus)} className="hover:text-charcoal">{messages.nav.menus}</Link>
          <Link href={localePath(locale, navRoute.gallery)} className="hover:text-charcoal">{messages.nav.gallery}</Link>
          <Link href={localePath(locale, navRoute.about)} className="hover:text-charcoal">{messages.nav.about}</Link>
          <Link href={localePath(locale, navRoute.faq)} className="hover:text-charcoal">{messages.nav.faq}</Link>
          <Link
            href={localePath(locale, navRoute.booking)}
            className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-[0_10px_32px_rgba(21,18,14,0.28)]"
          >
            {messages.nav.booking}
          </Link>
        </nav>

        <LocaleSwitcher currentLocale={locale} />
      </div>
    </header>
  );
}
