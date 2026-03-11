interface TimelineStepsProps {
  steps: string[];
}

export function TimelineSteps({ steps }: TimelineStepsProps) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step} className="surface-card reveal-up group relative overflow-hidden" style={{ animationDelay: `${index * 120}ms` }}>
          <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-xs font-semibold text-ivory">
            {index + 1}
          </span>
          <p className="text-sm text-charcoal/90">{step}</p>
          <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-full bg-gold/10 blur-2xl transition group-hover:scale-110" />
        </li>
      ))}
    </ol>
  );
}
