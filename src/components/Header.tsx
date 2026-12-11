import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Calendar, Menu, Search } from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
import { NAV_ITEMS, resolveNavForPathname } from '../utils/navigation.ts';
import { cn } from '../lib/utils.ts';
import { Sheet } from './ui/sheet.tsx';

interface HeaderProps {
  onOpenCommandPalette?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const openMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const location = useLocation();
  const activeNav = resolveNavForPathname(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const renderLogoBadge = () => (
    <Link
      to="/"
      aria-label="AssistifySteve Home"
      className="group relative inline-flex items-center gap-2.5 shrink-0 rounded-full pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
    >
      <span
        className="relative w-8 h-8 rounded-full p-[1.5px] shrink-0 transition-transform duration-300 group-hover:scale-105"
        style={{
          background:
            'linear-gradient(90deg, hsl(var(--brand-light)) 0%, hsl(var(--brand-blue)) 100%)',
        }}
      >
        <span className="w-full h-full rounded-full overflow-hidden bg-bg flex items-center justify-center">
          <img
            src="./assets/aistudio/exec-21d53f67-1ccd-4029-a5aa-7cbd6e391364_transparent_172a67f2.png"
            alt="AssistifySteve icon"
            className="w-full h-full object-cover object-center scale-[1.2] rounded-full"
          />
        </span>
      </span>
      <span className="text-sm font-medium tracking-tight text-text-primary whitespace-nowrap">
        AssistifySteve
      </span>
    </Link>
  );

  return (
    <>
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 flex justify-center pointer-events-none">
        <div
          className={cn(
            'pointer-events-auto w-full md:w-auto rounded-full border transition-all duration-300 px-3.5 sm:px-4 h-13 sm:h-14 flex items-center justify-between md:justify-center gap-3 md:gap-5',
            scrolled
              ? 'bg-bg/90 backdrop-blur-xl border-white/15 shadow-2xl shadow-black/70'
              : 'bg-surface/80 backdrop-blur-xl border-stroke/90 shadow-xl shadow-black/50'
          )}
        >
          {/* Left Zone: Circular Brand Emblem & Name */}
          {renderLogoBadge()}

          {/* Center Zone: Desktop Route Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={cn(
                    'relative px-3.5 py-1.5 text-sm rounded-full whitespace-nowrap shrink-0 transition-colors duration-200',
                    isActive
                      ? 'text-text-primary font-medium bg-bg border border-stroke'
                      : 'text-muted hover:text-text-primary border border-transparent'
                  )}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Zone: Command Palette + Primary CTA + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette (Cmd+K)"
                title="Quick navigate (Cmd+K / Ctrl+K)"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs rounded-full px-3 py-1.5 border border-stroke bg-bg/85 text-muted hover:text-text-primary hover:border-white/20 transition-colors whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <kbd className="font-mono text-[11px] tracking-tight text-muted/90">⌘K</kbd>
              </button>
            )}

            <a
              href={BRAND_DATA.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book a Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="inline-flex md:hidden items-center gap-1 rounded-full bg-text-primary text-bg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0"
            >
              <span>Contact</span>
            </Link>

            <button
              ref={openMenuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-sheet"
              aria-label="Open navigation menu"
              className="inline-flex md:hidden w-9 h-9 rounded-full bg-bg border border-stroke items-center justify-center text-text-primary hover:bg-stroke/50 transition-colors shrink-0"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Sheet */}
      <Sheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        ariaLabel="Mobile navigation menu"
        returnFocusRef={openMenuButtonRef}
      >
        <div className="flex flex-col h-full justify-between gap-6">
          <div className="space-y-5">
            <div className="pr-10">
              <span className="font-display italic text-2xl text-text-primary">
                AssistifySteve
              </span>
            </div>
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.setTimeout(() => onOpenCommandPalette(), 50);
                }}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-stroke bg-bg text-xs text-muted hover:text-text-primary transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-brand-blue" aria-hidden="true" />
                  <span>Quick search &amp; jump...</span>
                </span>
                <kbd className="font-mono text-[10px] text-muted">⌘K</kbd>
              </button>
            )}

            <nav aria-label="Mobile routes">
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'flex items-center justify-between px-4 py-3 rounded-2xl border transition-colors',
                          isActive
                            ? 'bg-bg border-brand-blue/50 text-text-primary'
                            : 'border-transparent text-muted hover:bg-bg/60 hover:border-stroke hover:text-text-primary'
                        )}
                      >
                        <div className="min-w-0">
                          <span className="block text-base font-medium leading-snug">
                            {item.label}
                          </span>
                          <span className="block text-xs text-muted truncate mt-0.5">
                            {item.subtitle}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-muted/75 shrink-0 ml-3">
                          {item.index}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="pt-5 border-t border-stroke space-y-3">
            <a
              href={BRAND_DATA.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-text-primary text-bg px-5 py-3 text-sm font-medium transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book a Discovery Call</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-[11px] text-center text-muted">
              {BRAND_DATA.tagline}
            </p>
          </div>
        </div>
      </Sheet>
    </>
  );
};
