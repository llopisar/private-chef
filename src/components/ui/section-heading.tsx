interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? (
        <p className="mb-2 text-xs uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
      ) : null}
      <h2 className={`font-display text-4xl leading-tight sm:text-5xl ${light ? 'text-ivory' : 'text-charcoal'}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-sm sm:text-base ${light ? 'text-ivory/80' : 'text-charcoal/75'}`}>{description}</p>
      ) : null}
    </div>
  );
}
