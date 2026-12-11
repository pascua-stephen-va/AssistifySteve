import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Calendar } from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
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

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.95, delay: 0.05 }
      ).fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(8px)', y: 14 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.85, stagger: 0.08 },
        0.2
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const currentRole = HERO_ROLES[roleIndex];

  const scrollToProof = () => {
    const el = document.getElementById('proof-strip');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-bg px-6 pt-16 pb-20"
    >
      <HlsBackgroundVideo src={HERO_VIDEO_URL} overlayClassName="bg-black/45" fadeBottom />

      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        {/* Brand Wordmark */}
        <div className="blur-in mb-6">
          <img
            src="./assets/aistudio/exec-c79f161e-5003-43e5-a0d9-0035651b910e_transparent_211db0f4.png"
            alt="AssistifySteve"
            className="h-9 sm:h-11 md:h-12 w-auto object-contain select-none"
          />
        </div>

        {/* Display Headline */}
        <h1 className="name-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.92] tracking-tight text-text-primary mb-5">
          Stephen Pascua
        </h1>

        {/* Rotating Role Line */}
        <p className="blur-in text-lg md:text-2xl text-text-primary/80 mb-5 font-body">
          {currentRole.article}{' '}
          <span
            key={roleIndex}
            className="font-display italic text-text-primary text-2xl md:text-3xl animate-role-fade-in inline-block px-1"
          >
            {currentRole.label}
          </span>{' '}
          working globally.
        </p>

        {/* High-Contrast Positioning Copy */}
        <p className="blur-in text-base md:text-lg font-normal text-white/95 max-w-2xl mx-auto mb-10 leading-relaxed [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.95)]">
          Designing seamless operational workflows, resilient IT systems, and AI vibe-coded websites that bring modern brands and remote teams to life.
        </p>

        {/* Primary & Secondary Route CTAs */}
        <div className="blur-in inline-flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/work"
            className="group relative rounded-full text-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span
              className="absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden="true"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary font-medium transition-colors duration-200 whitespace-nowrap">
              <span>Explore Featured Work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 border border-white/25 bg-bg/75 backdrop-blur-md text-text-primary hover:border-brand-blue hover:bg-surface/90 text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-brand-blue" aria-hidden="true" />
            <span>Start a Project</span>
          </Link>
        </div>

        <p className="blur-in mt-6 text-xs uppercase tracking-[0.22em] text-text-primary/70">
          {BRAND_DATA.tagline}
        </p>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToProof}
        aria-label="Scroll down to portfolio highlights"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted hover:text-text-primary transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
        <span className="w-px h-8 bg-stroke relative overflow-hidden block">
          <span className="absolute inset-x-0 top-0 h-1/2 accent-gradient animate-scroll-down block" />
        </span>
      </button>
    </section>
  );
};
