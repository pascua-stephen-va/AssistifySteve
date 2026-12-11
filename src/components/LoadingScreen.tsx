import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BRAND_DATA } from '../data/portfolioData.ts';

interface LoadingScreenProps {
  onComplete?: () => void;
}

function shouldSkipLoading(): boolean {
  if (typeof window === 'undefined') return true;
  const searchParams = new URLSearchParams(window.location.search);
  if (searchParams.get('autostart') === '1') return true;
  const hashQuery = window.location.hash.split('?')[1];
  if (hashQuery) {
    const hashParams = new URLSearchParams(hashQuery);
    if (hashParams.get('autostart') === '1') return true;
  }
  return false;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !shouldSkipLoading());
  const [progress, setProgress] = useState<number>(() => (shouldSkipLoading() ? 100 : 0));

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const duration = prefersReducedMotion ? 260 : 1050;
    const startTime = performance.now();
    let frameId = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic for smooth initial acceleration and crisp 100% finish
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, prefersReducedMotion ? 80 : 180);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(finishTimer);
    };
  }, [visible, prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading AssistifySteve portfolio"
          initial={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] bg-bg flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="flex flex-col items-center text-center max-w-md">
            {/* Circular Brand Emblem */}
            <div className="w-14 h-14 rounded-full p-[2px] accent-gradient mb-5 shadow-lg shadow-brand-blue/20">
              <div className="w-full h-full rounded-full overflow-hidden bg-bg flex items-center justify-center">
                <img
                  src="./assets/aistudio/exec-21d53f67-1ccd-4029-a5aa-7cbd6e391364_transparent_172a67f2.png"
                  alt="AssistifySteve emblem"
                  className="w-full h-full object-cover object-center scale-[1.2] rounded-full"
                />
              </div>
            </div>

            {/* Wordmark */}
            <img
              src="./assets/aistudio/exec-c79f161e-5003-43e5-a0d9-0035651b910e_transparent_211db0f4.png"
              alt="AssistifySteve"
              className="h-9 sm:h-11 w-auto object-contain mb-3"
            />

            <p className="text-[11px] uppercase tracking-[0.26em] text-muted mb-7">
              {BRAND_DATA.tagline}
            </p>

            {/* Hairline Gradient Progress Track */}
            <div className="w-48 sm:w-56 h-[2px] rounded-full bg-stroke overflow-hidden">
              <div
                className="h-full accent-gradient transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 text-xs font-mono tabular-nums text-muted/85">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
