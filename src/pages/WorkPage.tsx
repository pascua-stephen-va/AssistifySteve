import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  FEATURED_WORK,
  SHORT_CATEGORY_LABELS,
  WORK_CATEGORIES,
} from '../data/portfolioData.ts';
import { WORK_IMAGES } from '../data/visualAssets.ts';
import { TabsList, TabsTrigger } from '../components/ui/tabs.tsx';
import { SpotlightCard } from '../components/ui/card.tsx';

export const WorkPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredWork = useMemo(
    () =>
      selectedCategory === 'All'
        ? FEATURED_WORK
        : FEATURED_WORK.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="py-14 md:py-20 bg-bg">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Page Header */}
        <header className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
            Portfolio Archive
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-text-primary mb-4">
            Systems &amp; <span className="font-display italic">case studies</span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Every proprietary web application, training lab, automation hub, and digital storefront built by Stephen Pascua. Open any project for its architecture breakdown or launch the live deployment.
          </p>
        </header>

        {/* Category Filter Tabs */}
        <TabsList label="Filter projects by category" className="mb-10">
          {WORK_CATEGORIES.map((category) => (
            <TabsTrigger
              key={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {SHORT_CATEGORY_LABELS[category] || category}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Projects Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredWork.map((item) => {
              const artwork = WORK_IMAGES[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                >
                  <SpotlightCard className="h-full flex flex-col group">
                    <Link
                      to={`/work/${item.slug}`}
                      className="block relative aspect-[16/10] overflow-hidden border-b border-stroke bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    >
                      {artwork ? (
                        <img
                          src={artwork}
                          alt={`${item.title} interface visual`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-surface via-bg to-surface" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-text-primary/85 truncate">
                          {item.step} · {item.category}
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <Link
                            to={`/work/${item.slug}`}
                            className="font-display italic text-3xl text-text-primary hover:text-brand-light transition-colors"
                          >
                            {item.title}
                          </Link>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Launch ${item.title} live website`}
                            className="inline-flex items-center gap-1 rounded-full border border-stroke bg-bg hover:border-brand-blue px-3 py-1.5 text-xs text-muted hover:text-text-primary transition-colors shrink-0"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>

                        <p className="text-xs text-brand-blue mb-3">{item.badge}</p>
                        <p className="text-sm text-muted leading-relaxed mb-4">
                          {item.summary}
                        </p>

                        <p className="text-xs text-text-primary/80">
                          {item.stackTags.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-stroke flex items-center justify-between gap-4">
                        <span className="text-xs text-muted truncate">{item.timeline}</span>
                        <Link
                          to={`/work/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-text-primary hover:text-brand-light transition-colors shrink-0"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-stroke bg-surface/65 p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display italic text-3xl text-text-primary mb-1.5">
              Need a custom operational engine or website?
            </h2>
            <p className="text-sm text-muted max-w-xl">
              Let&apos;s map your workflow bottlenecks or design your brand flagship via WebVibe Creative PH.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};
