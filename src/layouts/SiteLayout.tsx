import React, { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Header } from '../components/Header.tsx';
import { SiteFooter } from '../components/SiteFooter.tsx';
import { ReadingProgressBar } from '../components/ReadingProgressBar.tsx';
import { CommandPalette } from '../components/CommandPalette.tsx';
import { ScrollToTopButton } from '../components/ScrollToTopButton.tsx';
import { MagneticCursor } from '../components/MagneticCursor.tsx';
import { LoadingScreen } from '../components/LoadingScreen.tsx';
import { resolvePageMeta } from '../utils/navigation.ts';

export const SiteLayout: React.FC = () => {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const isHome = location.pathname === '/' || location.pathname === '';

  const handleLoadingComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  const openCommandPalette = useCallback(() => {
    setCommandPaletteOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCommandPaletteOpen(false);
  }, []);

  // Scroll to top and synchronize per-route <title> & meta description on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const meta = resolvePageMeta(location.pathname);
    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
  }, [location.pathname]);

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const main = document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: false });
      main.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary flex flex-col">
      <LoadingScreen onComplete={handleLoadingComplete} />

      {/* HashRouter-safe Skip to Main Content Link */}
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-text-primary focus:text-bg focus:text-xs focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header onOpenCommandPalette={openCommandPalette} />
      <ReadingProgressBar />

      <main
        id="main-content"
        tabIndex={-1}
        className={isHome ? 'flex-1 focus:outline-none' : 'flex-1 pt-20 md:pt-24 focus:outline-none'}
      >
        <motion.div
          key={location.pathname}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet context={{ introReady }} />
        </motion.div>
      </main>

      <SiteFooter />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onOpen={openCommandPalette}
        onClose={closeCommandPalette}
      />
      <ScrollToTopButton />
      <MagneticCursor />
    </div>
  );
};
