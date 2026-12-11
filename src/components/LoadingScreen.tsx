import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete?: () => void;
}

const LOADING_WORDS = ['Simplify.', 'Organize.', 'Automate.', 'Assistified.'];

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
  const [wordIndex, setWordIndex] = useState<number>(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const duration = prefersReducedMotion ? 260 : 1850;
    const startTime = performance.now();
    let frameId = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const nextProgress = Math.round(ratio * 100);
      setProgress(nextProgress);

      if (ratio < 1) {
        const nextWordIdx = Math.min(
          Math.floor(ratio * LOADING_WORDS.length),
          LOADING_WORDS.length - 1
        );
        setWordIndex(nextWordIdx);
        frameId = window.requestAnimationFrame(tick);
      } else {
        setWordIndex(LOADING_WORDS.length - 1);
        finishTimer = window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, prefersReducedMotion ? 60 : 280);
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
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden"
        >
          {/* Top-left Label */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Portfolio
            </span>
            <span className="text-xs text-muted uppercase tracking-[0.24em] hidden sm:inline">
              AssistifySteve
            </span>
          </div>

          {/* Center Rotating Editorial Word */}
          <div className="flex items-center justify-center my-auto px-4">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: prefersReducedMotion ? 0.08 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-display italic text-5xl sm:text-7xl md:text-8xl tracking-tight text-text-primary/85 text-center"
              >
                {LOADING_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Bottom Row: Tagline + Giant Tabular Counter */}
          <div className="flex items-end justify-between gap-4 pb-3">
            <span className="text-[11px] sm:text-xs text-muted uppercase tracking-[0.22em]">
              Stephen Pascua · Global Operations &amp; Systems
            </span>
            <span className="font-display italic text-6xl sm:text-8xl md:text-9xl text-text-primary tabular-nums leading-none">
              {String(progress).padStart(3, '0')}
            </span>
          </div>

          {/* Bottom Full-Width Gradient Progress Track */}
          <div className="absolute bottom-0 inset-x-0 h-[3px] bg-stroke/60">
            <div
              className="h-full accent-gradient transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
