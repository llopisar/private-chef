import { Testimonial } from '@/types/domain';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="surface-card h-full border-sand/50 bg-gradient-to-b from-white to-stone/35">
      <blockquote className="font-display text-2xl leading-snug text-charcoal/90">"{testimonial.quote}"</blockquote>
      <figcaption className="mt-5 border-t border-sand pt-4 text-xs uppercase tracking-wide text-charcoal/65">
        {testimonial.author} - {testimonial.occasion}
      </figcaption>
    </figure>
  );
}
