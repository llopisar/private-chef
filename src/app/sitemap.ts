import type { MetadataRoute } from 'next';
import { locales } from '@/lib/locales';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';
  const paths = ['', '/experience', '/menus', '/gallery', '/about', '/faq', '/booking'];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.8
    }))
  );
}
