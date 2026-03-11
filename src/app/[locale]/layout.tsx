import { notFound } from 'next/navigation';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { isLocale, locales } from '@/lib/locales';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar locale={locale} messages={messages} />
      <main>{children}</main>
      <Footer locale={locale} messages={messages} />
    </div>
  );
}
