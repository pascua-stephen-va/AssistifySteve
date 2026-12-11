import React, { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
import { computeHeroParallaxOffset, getNextHeroRoleIndex } from '../utils/heroMotion.ts';
import { HlsBackgroundVideo } from './HlsBackgroundVideo.tsx';

const HERO_ROLES: { article: string; label: string }[] = [
  { article: 'An', label: 'AI Vibe Coder' },
  { article: 'A', label: 'Website Builder' },
  { article: 'An', label: 'IT Specialist' },
  { article: 'An', label: 'Ops Architect' },
  { article: 'A', label: 'VA Mentor' },
  { article: 'An', label: 'Automator' },
];

const HERO_VIDEO_URL = './assets/aistudio/motionsites-background-1ed54127_db250406.mp4';
const TAGLINE_WORDS = BRAND_DATA.tagline.split(' ');
const EASE_EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface LayoutContextValue {
  introReady?: boolean;
}

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [finePointer, setFinePointer] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const outletContext = useOutletContext<LayoutContextValue | null>();
  const introReady = outletContext?.introReady ?? true;

  // Smooth spring motion values for subtle multi-depth pointer parallax
  const wordmarkRawX = useMotionValue(0);
  const wordmarkRawY = useMotionValue(0);
  const headlineRawX = useMotionValue(0);
  const headlineRawY = useMotionValue(0);
  const ctaRawX = useMotionValue(0);
  const ctaRawY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 24, mass: 0.6 };
  const wordmarkX = useSpring(wordmarkRawX, springConfig);
  const wordmarkY = useSpring(wordmarkRawY, springConfig);
  const headlineX = useSpring(headlineRawX, springConfig);
  const headlineY = useSpring(headlineRawY, springConfig);
  const ctaX = useSpring(ctaRawX, springConfig);
  const ctaY = useSpring(ctaRawY, springConfig);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => getNextHeroRoleIndex(prev, HERO_ROLES.length));
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const syncPointer = () => setFinePointer(pointerQuery.matches);
    syncPointer();
    pointerQuery.addEventListener('change', syncPointer);
    return () => pointerQuery.removeEventListener('change', syncPointer);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !finePointer || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    const wordmarkOffset = computeHeroParallaxOffset(normX, normY, 9);
    const headlineOffset = computeHeroParallaxOffset(normX, normY, 5);
    const ctaOffset = computeHeroParallaxOffset(normX, normY, 4);

    wordmarkRawX.set(wordmarkOffset.x);
    wordmarkRawY.set(wordmarkOffset.y);
    headlineRawX.set(headlineOffset.x);
    headlineRawY.set(headlineOffset.y);
    ctaRawX.set(ctaOffset.x);
    ctaRawY.set(ctaOffset.y);
  };

  const handlePointerLeave = () => {
    wordmarkRawX.set(0);
    wordmarkRawY.set(0);
    headlineRawX.set(0);
    headlineRawY.set(0);
    ctaRawX.set(0);
    ctaRawY.set(0);
  };

  const currentRole = HERO_ROLES[roleIndex];

  const scrollToProof = () => {
    const el = document.getElementById('proof-strip');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const entranceState = introReady ? 'visible' : 'hidden';

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg px-6 pt-24 pb-20"
    >
      <HlsBackgroundVideo src={HERO_VIDEO_URL} overlayClassName="bg-black/45" fadeBottom />

      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        {/* Brand Wordmark: floating entrance + gentle continuous breath + hover lift */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: wordmarkX, y: wordmarkY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96, filter: 'blur(6px)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : introReady
                ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                : { opacity: 0, y: 18, scale: 0.96, filter: 'blur(6px)' }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: EASE_EXPO_OUT, delay: 0.04 }}
          className="mb-6"
        >
          <motion.div
            animate={
              prefersReducedMotion || !introReady
                ? undefined
                : { y: [0, -4, 0] }
            }
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
            className="inline-block transition-[filter] duration-200 hover:drop-shadow-[0_0_16px_rgba(89,128,177,0.35)]"
          >
            <img
              src="./assets/aistudio/exec-c79f161e-5003-43e5-a0d9-0035651b910e_transparent_211db0f4.png"
              alt="AssistifySteve"
              className="h-9 sm:h-11 md:h-12 w-auto object-contain select-none"
            />
          </motion.div>
        </motion.div>

        {/* Display Headline: floating entrance + subtle interactive hover shimmer */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: headlineX, y: headlineY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : entranceState === 'visible'
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 30, filter: 'blur(8px)' }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: EASE_EXPO_OUT, delay: 0.12 }}
        >
          <motion.h1
            whileHover={prefersReducedMotion ? undefined : { scale: 1.012, y: -2 }}
            transition={{ duration: 0.2, ease: EASE_EXPO_OUT }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.92] tracking-tight text-text-primary mb-5 cursor-default transition-[text-shadow] duration-300 hover:[text-shadow:0_6px_32px_rgba(89,128,177,0.28)]"
          >
            Stephen Pascua
          </motion.h1>
        </motion.div>

        {/* Rotating Role Line: smooth swap + click/hover to explore roles */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : introReady
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 18, filter: 'blur(6px)' }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: EASE_EXPO_OUT, delay: 0.2 }}
          className="text-lg md:text-2xl text-text-primary/80 mb-5 font-body"
        >
          {currentRole.article}{' '}
          <button
            type="button"
            onClick={() => setRoleIndex((prev) => getNextHeroRoleIndex(prev, HERO_ROLES.length))}
            aria-label={`Current role: ${currentRole.label}. Click to cycle roles.`}
            title="Click to cycle role"
            className="inline-flex items-center justify-center rounded-md px-1.5 py-0.5 text-text-primary hover:text-brand-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(4px)' }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_EXPO_OUT }}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                className="font-display italic text-2xl md:text-3xl inline-block underline decoration-brand-blue/40 underline-offset-[6px] hover:decoration-brand-light/70"
              >
                {currentRole.label}
              </motion.span>
            </AnimatePresence>
          </button>{' '}
          working globally.
        </motion.p>

        {/* High-Contrast Positioning Copy */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : introReady
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 18, filter: 'blur(6px)' }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: EASE_EXPO_OUT, delay: 0.28 }}
          className="text-base md:text-lg font-normal text-white/95 max-w-2xl mx-auto mb-10 leading-relaxed [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.95)]"
        >
          Designing seamless operational workflows, resilient IT systems, and AI vibe-coded websites that bring modern brands and remote teams to life.
        </motion.p>

        {/* Primary & Secondary Route CTAs: staggered float-in + tactile spring hover lift */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: ctaX, y: ctaY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : introReady
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 20, filter: 'blur(4px)' }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: EASE_EXPO_OUT, delay: 0.36 }}
          className="inline-flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_EXPO_OUT }}
          >
            <Link
              to="/work"
              className="group relative inline-flex rounded-full text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <span
                className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary font-medium transition-colors duration-200 whitespace-nowrap shadow-lg shadow-black/40">
                <span>Explore Featured Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_EXPO_OUT }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 border border-white/25 bg-bg/75 backdrop-blur-md text-text-primary hover:border-brand-blue hover:bg-surface/90 hover:shadow-[0_10px_28px_rgba(89,128,177,0.22)] text-sm font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <Calendar
                className="w-4 h-4 text-brand-blue transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>Start a Project</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Interactive Word-by-Word Tagline */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.72, y: 0 }
              : introReady
                ? { opacity: 0.72, y: 0 }
                : { opacity: 0, y: 12 }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.68, ease: EASE_EXPO_OUT, delay: 0.44 }}
          className="mt-6 text-xs uppercase tracking-[0.22em] text-text-primary/70 flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
        >
          {TAGLINE_WORDS.map((word) => (
            <motion.span
              key={word}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.16, ease: EASE_EXPO_OUT }}
              className="inline-block cursor-default transition-colors duration-200 hover:text-brand-light"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>

      {/* Scroll Indicator: subtle float + hover lift */}
      <motion.button
        type="button"
        onClick={scrollToProof}
        aria-label="Scroll down to portfolio highlights"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, y: 0 }
            : introReady
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 10 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: EASE_EXPO_OUT, delay: 0.52 }}
        whileHover={prefersReducedMotion ? undefined : { y: 2 }}
        className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted hover:text-text-primary transition-colors duration-200"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] transition-transform duration-200 group-hover:scale-105">
          Scroll
        </span>
        <span className="w-px h-8 bg-stroke relative overflow-hidden block transition-transform duration-200 group-hover:scale-y-110">
          <span className="absolute inset-x-0 top-0 h-1/2 accent-gradient animate-scroll-down block" />
        </span>
      </motion.button>
    </section>
  );
};
