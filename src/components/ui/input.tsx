import React from 'react';
import { cn } from '../../lib/utils.ts';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', hasError = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border bg-bg px-4 py-2.5 text-sm text-text-primary placeholder:text-muted/65 transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand-blue/60',
          hasError
            ? 'border-red-400/80 focus-visible:border-red-400'
            : 'border-stroke focus-visible:border-brand-blue',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
