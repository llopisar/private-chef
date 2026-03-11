import { Locale } from '@/lib/locales';

export function buildMetadata({
  locale,
  title,
  description,
  path
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';
  const canonical = `${baseUrl}/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${baseUrl}/en${path}`,
        es: `${baseUrl}/es${path}`,
        pt: `${baseUrl}/pt${path}`
      }
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website'
    }
  };
}
