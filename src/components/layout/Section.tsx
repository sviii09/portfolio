import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'muted' | 'dark';
};

export function Section({ id, children, className, variant = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-py',
        variant === 'muted' && 'bg-section-muted',
        variant === 'dark' && 'bg-section-dark text-section-dark-fg',
        className,
      )}
    >
      <div className="site-container">{children}</div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        'mb-14 max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        light && 'text-white/95',
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-xs font-semibold uppercase tracking-[0.2em]',
            light ? 'text-teal-200' : 'text-secondary',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2 className={cn('font-display text-3xl md:text-4xl lg:text-[2.75rem] leading-tight', light && 'text-white')}>
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base md:text-lg leading-relaxed',
            light ? 'text-white/75' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </header>
  );
}
