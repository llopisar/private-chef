'use client';

import { MouseEvent, useCallback } from 'react';
import Image from 'next/image';
import { CtaButton } from '@/components/ui/cta-button';
import type { HeroImage } from '@/types/domain';
import { Locale } from '@/lib/locales';
import { localePath } from '@/lib/routes';

interface HeroSectionProps {
  locale: Locale;
  title: string;
  subtitle: string;
  primaryLabel: string;
  secondaryLabel: string;
  heroImage: HeroImage;
}

export function HeroSection({
  locale,
  title,
  subtitle,
  primaryLabel,
  secondaryLabel,
  heroImage
}: HeroSectionProps) {
  const onMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    target.style.setProperty('--mx', `${x}%`);
    target.style.setProperty('--my', `${y}%`);
  }, []);

  return (
    <section className="hero-interactive relative overflow-hidden bg-charcoal text-ivory" onMouseMove={onMove}>
      <div className="absolute inset-0">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 grid-faint opacity-20 mix-blend-soft-light" />
      <div className="hero-orb-left absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/25 blur-3xl transition-transform duration-500" />
      <div className="hero-orb-right absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sand/20 blur-3xl transition-transform duration-500" />

      <div className="section-shell relative py-24 sm:py-32 lg:py-40">
        <p className="animate-revealUp mb-4 text-xs uppercase tracking-[0.25em] text-sand">Private Omakase Experience</p>
        <h1 className="animate-revealUp max-w-4xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="animate-revealUp mt-6 max-w-2xl text-sm text-ivory/85 sm:text-lg">{subtitle}</p>

        <div className="animate-revealUp mt-10 flex flex-wrap gap-3">
          <CtaButton href={localePath(locale, '/booking')}>{primaryLabel}</CtaButton>
          <CtaButton href={localePath(locale, '/gallery')} variant="secondary">
            {secondaryLabel}
          </CtaButton>
        </div>

        <div className="mt-14 grid max-w-3xl gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-4 text-xs uppercase tracking-[0.14em] text-ivory/85 backdrop-blur">
            Chef-led precision
          </div>
          <div className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-4 text-xs uppercase tracking-[0.14em] text-ivory/85 backdrop-blur">
            Intimate hosting
          </div>
          <div className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-4 text-xs uppercase tracking-[0.14em] text-ivory/85 backdrop-blur">
            Seasonal curation
          </div>
        </div>
      </div>
    </section>
  );
}

