import React from 'react';
import { cn } from '../../lib/utils.ts';

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
}

export const TabsList: React.FC<TabsListProps> = ({ label, className, children, ...props }) => {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-surface/80 border border-stroke', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  active,
  className,
  children,
  ...props
}) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={cn(
        'px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue',
        active
          ? 'bg-text-primary text-bg shadow-sm'
          : 'text-muted hover:text-text-primary hover:bg-bg/60',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
