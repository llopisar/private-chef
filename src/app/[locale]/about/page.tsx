import { Metadata } from 'next';
import { SectionHeading } from '@/components/ui/section-heading';
import { getMessages, resolveLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);

  return buildMetadata({
    locale,
    title: `${messages.about.title} | ${messages.brand.name}`,
    description: messages.about.intro,
    path: '/about'
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const m = getMessages(locale);

  return (
    <div className="section-shell py-16 sm:py-20">
      <SectionHeading title={m.about.title} description={m.about.intro} />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <article className="surface-card">
          <h2 className="font-display text-3xl">{m.about.philosophyTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{m.about.philosophy}</p>

          <h3 className="mt-8 font-display text-2xl">{m.about.storyTitle}</h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{m.about.story}</p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{m.about.closing}</p>
        </article>
        <aside className="surface-card grid-faint flex items-center justify-center rounded-3xl p-8 text-center">
          <p className="font-display text-4xl text-charcoal">Chef Portrait</p>
        </aside>
      </div>
    </div>
  );
}
