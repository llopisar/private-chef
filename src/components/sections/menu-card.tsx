import type { MenuTier } from '@/types/domain';

export function MenuCard({ tier }: { tier: MenuTier }) {
  return (
    <article className="surface-card group flex h-full flex-col justify-between transition duration-300 hover:-translate-y-1 hover:border-gold/50">
      <div>
        <h3 className="font-display text-3xl text-charcoal">{tier.title}</h3>
        <p className="mt-1 text-sm text-charcoal/70">{tier.subtitle}</p>
        <p className="mt-4 text-xs uppercase tracking-wide text-gold">{tier.guests}</p>
        <ul className="mt-4 space-y-2 text-sm text-charcoal/85">
          {tier.highlights.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </div>
      <p className="mt-6 border-t border-sand/80 pt-4 text-sm text-charcoal/70">{tier.note}</p>
    </article>
  );
}
