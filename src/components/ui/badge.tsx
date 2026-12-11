import React from 'react';
import { cn } from '../../lib/utils.ts';

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'accent';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-text-primary text-bg border-transparent',
  secondary: 'bg-bg/80 text-text-primary/85 border-stroke',
  outline: 'bg-transparent text-muted border-stroke',
  accent: 'bg-brand-blue/15 text-brand-light border-brand-blue/35',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'secondary',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap shrink-0',
        BADGE_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
};
