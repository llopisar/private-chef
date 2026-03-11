import Link, { LinkProps } from 'next/link';
import { cn } from '@/lib/cn';

interface CtaButtonProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export function CtaButton({
  children,
  className,
  variant = 'primary',
  ...props
}: CtaButtonProps) {
  return (
    <Link
      {...props}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition duration-300 hover:-translate-y-0.5',
        variant === 'primary'
          ? 'bg-charcoal text-ivory shadow-[0_10px_32px_rgba(21,18,14,0.32)] hover:bg-night'
          : 'border border-sand bg-ivory/70 text-charcoal hover:border-gold hover:bg-ivory',
        className
      )}
    >
      {children}
    </Link>
  );
}
