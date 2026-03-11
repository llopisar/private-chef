import { Locale } from '@/lib/locales';

export function localePath(locale: Locale, path = '') {
  return `/${locale}${path}`;
}

export const navRoute = {
  home: '',
  experience: '/experience',
  menus: '/menus',
  gallery: '/gallery',
  about: '/about',
  faq: '/faq',
  booking: '/booking'
} as const;
