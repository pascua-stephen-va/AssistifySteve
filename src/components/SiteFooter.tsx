import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Mail } from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
import { NAV_ITEMS } from '../utils/navigation.ts';
import { Separator } from './ui/separator.tsx';

const SOCIAL_LINKS = [
  { name: 'WebVibe Creative PH', url: BRAND_DATA.studioUrl },
  { name: 'Upwork', url: BRAND_DATA.social.upwork },
  { name: 'LinkedIn', url: BRAND_DATA.social.linkedin },
  { name: 'Facebook', url: BRAND_DATA.social.facebook },
  { name: 'Instagram', url: BRAND_DATA.social.instagram },
];

export const SiteFooter: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-stroke bg-bg pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
            >
              <img
                src="./assets/aistudio/exec-c79f161e-5003-43e5-a0d9-0035651b910e_transparent_211db0f4.png"
                alt="AssistifySteve"
                className="h-7 w-auto object-contain select-none"
              />
            </Link>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              {BRAND_DATA.tagline}
            </p>
            <p className="text-xs text-muted/85 max-w-sm leading-relaxed">
              {BRAND_DATA.credibilityAnchor}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={BRAND_DATA.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book a Discovery Call</span>
              </a>
              <a
                href={`mailto:${BRAND_DATA.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-surface hover:border-brand-blue/50 text-text-primary px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-brand-blue" aria-hidden="true" />
                <span>{BRAND_DATA.email}</span>
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted font-medium">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-text-primary/80 hover:text-text-primary transition-colors inline-flex items-center gap-2"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem & Profiles */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted font-medium">
              Profiles &amp; Studio
            </h2>
            <ul className="grid grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-primary/80 hover:text-text-primary transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator />

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="inline-flex items-center gap-2">
            <span>© {new Date().getFullYear()} AssistifySteve</span>
            <span aria-hidden="true">·</span>
            <span>Stephen Pascua</span>
          </div>
          <div className="text-center sm:text-right">
            <span>IT Systems · Executive Admin · AI Vibe Coding</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
