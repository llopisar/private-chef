interface TrustBadgeRowProps {
  items: string[];
}

export function TrustBadgeRow({ items }: TrustBadgeRowProps) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((item, idx) => (
        <div
          key={item}
          className="surface-card reveal-up border-sand/40 bg-gradient-to-b from-white/80 to-stone/40 text-sm text-charcoal/90"
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
