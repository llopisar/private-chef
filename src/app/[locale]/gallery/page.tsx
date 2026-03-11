import { Metadata } from 'next';
import { GalleryGrid } from '@/components/gallery/gallery-grid';
import { SectionHeading } from '@/components/ui/section-heading';
import { Reveal } from '@/components/ui/reveal';
import { siteContent } from '@/content/site';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.gallery.title} | ${messages.brand.name}`,
    description: messages.gallery.intro,
    path: '/gallery'
  });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);
  const content = siteContent[locale];

  return (
    <div className="section-shell py-16 sm:py-20">
      <Reveal>
        <SectionHeading title={m.gallery.title} description={m.gallery.intro} />
      </Reveal>
      <Reveal delay={120} className="mt-8">
        <GalleryGrid
          items={content.gallery}
          labels={{
            all: m.gallery.filterAll,
            plating: m.gallery.filterPlating,
            setup: m.gallery.filterSetup,
            moments: m.gallery.filterMoments
          }}
        />
      </Reveal>
    </div>
  );
}
