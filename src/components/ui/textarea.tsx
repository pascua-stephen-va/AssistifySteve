import React from 'react';
import { cn } from '../../lib/utils.ts';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex min-h-[96px] w-full rounded-xl border bg-bg px-4 py-3 text-sm text-text-primary placeholder:text-muted/65 transition-colors outline-none resize-y disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand-blue/60',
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
Textarea.displayName = 'Textarea';
