import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

export interface AccordionItemData {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string | null;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId = null,
  className,
}) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const baseId = useId();

  return (
    <div className={cn('divide-y divide-stroke border-y border-stroke', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 flex items-center justify-between gap-4 text-left text-text-primary hover:text-brand-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md"
            >
              <div className="min-w-0">
                <span className="block text-base font-medium text-text-primary">
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="block text-xs text-muted mt-1">{item.subtitle}</span>
                )}
              </div>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-muted shrink-0 transition-transform duration-200',
                  isOpen && 'rotate-180 text-brand-light'
                )}
                aria-hidden="true"
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={cn('pb-5 text-sm text-muted leading-relaxed', !isOpen && 'hidden')}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
