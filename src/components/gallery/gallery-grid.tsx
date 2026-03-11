'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import type { GalleryItem } from '@/types/domain';

type Filter = 'all' | GalleryItem['category'];

interface GalleryGridProps {
  items: GalleryItem[];
  labels: {
    all: string;
    plating: string;
    setup: string;
    moments: string;
  };
}

export function GalleryGrid({ items, labels }: GalleryGridProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') {
      return items;
    }
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  useEffect(() => {
    if (!activeItem) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem]);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <FilterButton label={labels.all} active={filter === 'all'} onClick={() => setFilter('all')} />
        <FilterButton label={labels.plating} active={filter === 'plating'} onClick={() => setFilter('plating')} />
        <FilterButton label={labels.setup} active={filter === 'setup'} onClick={() => setFilter('setup')} />
        <FilterButton label={labels.moments} active={filter === 'moments'} onClick={() => setFilter('moments')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="group overflow-hidden rounded-2xl border border-sand/60 bg-white/80 text-left shadow-float transition duration-300 hover:-translate-y-1"
            aria-label={item.title}
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-75" />
            </div>
            <div className="p-4">
              <p className="font-display text-2xl text-charcoal">{item.title}</p>
              <p className="mt-1 text-sm text-charcoal/70">{item.description}</p>
            </div>
          </button>
        ))}
      </div>

      {activeItem ? <LightboxModal item={activeItem} onClose={() => setActiveItem(null)} /> : null}
    </>
  );
}

function FilterButton({
  label,
  active,
  onClick
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wide transition duration-300 ${
        active
          ? 'border-charcoal bg-charcoal text-ivory shadow-[0_10px_25px_rgba(21,18,14,0.22)]'
          : 'border-sand bg-ivory text-charcoal/80 hover:border-gold hover:text-charcoal'
      }`}
    >
      {label}
    </button>
  );
}

function LightboxModal({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-charcoal shadow-glow"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs uppercase tracking-wide text-ivory"
        >
          Close
        </button>
        <div className="relative h-[72vh] min-h-[360px]">
          <Image src={item.image} alt={item.title} fill className="object-cover" sizes="90vw" priority />
        </div>
        <div className="p-5 text-ivory">
          <p className="font-display text-3xl">{item.title}</p>
          <p className="text-sm text-ivory/75">{item.description}</p>
        </div>
      </div>
    </div>
  );
}
