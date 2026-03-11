'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { locales, Locale } from '@/lib/locales';
import { cn } from '@/lib/cn';

function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return `/${locale}`;
  }

  if (locales.includes(segments[0] as Locale)) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }

  return `/${segments.join('/')}`;
}

export function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  return (
    <div className="inline-flex rounded-full border border-sand bg-white/80 p-1 text-xs font-medium">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocalePath(pathname, locale)}
          className={cn(
            'rounded-full px-3 py-1 uppercase tracking-wide',
            locale === currentLocale ? 'bg-charcoal text-ivory' : 'text-charcoal/80 hover:text-charcoal'
          )}
          aria-current={locale === currentLocale ? 'true' : undefined}
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
