import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils.ts';
import { getFocusableElements, trapFocusKeyDown } from '../../utils/focusTrap.ts';

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ariaLabel?: string;
  children: React.ReactNode;
  className?: string;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export const Sheet: React.FC<SheetProps> = ({
  open,
  onOpenChange,
  ariaLabel = 'Navigation menu',
  children,
  className,
  returnFocusRef,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const target = returnFocusRef?.current ?? previousFocusRef.current;
        target?.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    wasOpenRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      const focusables = getFocusableElements(panelRef.current);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        panelRef.current?.focus();
      }
    }, 15);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
        return;
      }
      trapFocusKeyDown(e, panelRef.current);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onOpenChange, returnFocusRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex justify-end"
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'relative h-full w-full max-w-sm bg-bg border-l border-stroke p-6 flex flex-col justify-between overflow-y-auto shadow-2xl focus:outline-none',
              className
            )}
          >
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={`Close ${ariaLabel}`}
              className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-surface border border-stroke flex items-center justify-center text-text-primary hover:border-brand-blue transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
