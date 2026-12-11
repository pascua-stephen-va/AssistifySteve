import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  Globe,
  HeartHandshake,
  Terminal,
} from 'lucide-react';
import {
  BRAND_DATA,
  CREDIBILITY_STATS,
  FEATURED_WORK,
  SERVICES_DATA,
} from '../data/portfolioData.ts';
import { WORK_IMAGES } from '../data/visualAssets.ts';
import { Hero } from '../components/Hero.tsx';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { ToolsMatrix } from '../components/ToolsMatrix.tsx';
import { Card, SpotlightCard } from '../components/ui/card.tsx';
import { Badge } from '../components/ui/badge.tsx';

const FLAGSHIP_IDS = new Set(['task-adjust', 'da-101', 'webvibe-studio', 'kinetic-type']);

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="w-4 h-4 text-brand-blue" aria-hidden="true" />,
  Briefcase: <Briefcase className="w-4 h-4 text-brand-blue" aria-hidden="true" />,
  HeartHandshake: <HeartHandshake className="w-4 h-4 text-brand-blue" aria-hidden="true" />,
  Globe: <Globe className="w-4 h-4 text-brand-blue" aria-hidden="true" />,
};

export const HomePage: React.FC = () => {
  const flagshipProjects = FEATURED_WORK.filter((p) => FLAGSHIP_IDS.has(p.id));
  const secondaryProjects = FEATURED_WORK.filter((p) => !FLAGSHIP_IDS.has(p.id));

  return (
    <div>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Proof & Credibility Stats Strip */}
      <section id="proof-strip" className="border-y border-stroke bg-bg py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stroke">
            {CREDIBILITY_STATS.map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                delay={idx * 0.08}
                className="py-5 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <div className="font-display italic text-4xl sm:text-5xl text-text-primary tabular-nums mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-text-primary">{stat.label}</div>
                <div className="text-xs text-muted mt-0.5">{stat.detail}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Work Preview */}
      <section className="py-16 md:py-24 bg-bg">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
                Selected Case Studies
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary">
                Featured <span className="font-display italic">systems</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-xl mt-2">
                Proprietary internal engines, interactive technical training labs, and custom websites built from concept to launch.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-5 py-2.5 text-sm text-text-primary transition-colors self-start md:self-auto shrink-0"
            >
              <span>View all 8 systems</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          {/* 4 Flagship Visual Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {flagshipProjects.map((project, idx) => {
              const artwork = WORK_IMAGES[project.id];
              return (
                <ScrollReveal key={project.id} delay={idx * 0.06}>
                  <SpotlightCard className="h-full flex flex-col group">
                    <Link
                      to={`/work/${project.slug}`}
                      className="block relative aspect-[16/10] overflow-hidden border-b border-stroke bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                    >
                      {artwork ? (
                        <img
                          src={artwork}
                          alt={`${project.title} preview`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-surface via-bg to-surface" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-primary/80">
                          {project.step} · {project.category}
                        </span>
                      </div>
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <Link
                            to={`/work/${project.slug}`}
                            className="font-display italic text-3xl text-text-primary hover:text-brand-light transition-colors"
                          >
                            {project.title}
                          </Link>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Launch ${project.title} live website`}
                            title={`Launch ${project.title}`}
                            className="p-2 rounded-full border border-stroke bg-bg text-muted hover:text-text-primary hover:border-brand-blue transition-colors shrink-0"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                        <p className="text-sm text-muted leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-stroke flex items-center justify-between gap-3 text-xs">
                        <span className="text-muted truncate">{project.badge}</span>
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 text-text-primary hover:text-brand-light font-medium shrink-0"
                        >
                          <span>Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Remaining 4 Systems Compact Directory Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {secondaryProjects.map((project) => (
              <Link
                key={project.id}
                to={`/work/${project.slug}`}
                className="group rounded-2xl border border-stroke bg-surface/65 hover:bg-surface hover:border-brand-blue/50 p-5 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="block text-[11px] font-mono text-muted mb-1.5">
                    {project.step} · {project.badge}
                  </span>
                  <h3 className="font-display italic text-2xl text-text-primary group-hover:text-brand-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 line-clamp-2 leading-relaxed">
                    {project.impactMetric}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-text-primary/80 group-hover:text-text-primary">
                  <span>Read case study</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview Teaser */}
      <section className="py-16 md:py-24 border-t border-stroke bg-bg">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
                Capabilities
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary">
                Core <span className="font-display italic">disciplines</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-xl mt-2">
                Integrated IT administration, executive operations, client retention cadences, and AI vibe-coded web builds.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-5 py-2.5 text-sm text-text-primary transition-colors self-start md:self-auto shrink-0"
            >
              <span>Full service scope &amp; fit matcher</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES_DATA.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.05}>
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-bg border border-stroke flex items-center justify-center shrink-0">
                        {SERVICE_ICONS[service.icon] || <Terminal className="w-4 h-4 text-brand-blue" />}
                      </div>
                      <Badge variant="outline">{service.tag}</Badge>
                    </div>
                    <h3 className="font-display italic text-2xl sm:text-3xl text-text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stroke flex items-center justify-between gap-3 text-xs">
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1.5 text-text-primary hover:text-brand-light font-medium"
                    >
                      <span>View deliverables</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    {service.externalUrl && (
                      <a
                        href={service.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-light hover:underline"
                      >
                        <span>{service.externalLabel || 'Visit site'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tools & Stack Highlight */}
      <section className="py-16 md:py-24 border-t border-stroke bg-bg">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
                Tech Stack
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary">
                Everyday <span className="font-display italic">toolchain</span>
              </h2>
              <p className="text-sm md:text-base text-muted max-w-xl mt-2">
                Click any platform to inspect how it fits into client workflows, SOPs, and engineering sprints.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-5 py-2.5 text-sm text-text-primary transition-colors self-start md:self-auto shrink-0"
            >
              <span>Browse all 19 tools &amp; credentials</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ToolsMatrix compact limit={6} />
        </div>
      </section>

      {/* 6. Verified Credibility & Trust Strip */}
      <section className="py-16 md:py-20 border-t border-stroke bg-bg">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <Card className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-brand-blue">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Verified Credentials &amp; Track Record</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-text-primary">
                {BRAND_DATA.credibilityAnchor}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {BRAND_DATA.valueProposition} Every workflow, SOP library, and WebVibe Creative PH launch is backed by repeatable training standards and clear documentation.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Read Full Resume &amp; Process</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND_DATA.social.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg hover:border-brand-blue px-5 py-2.5 text-xs sm:text-sm text-text-primary transition-colors"
                >
                  <span>Upwork Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_DATA.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg hover:border-brand-blue px-5 py-2.5 text-xs sm:text-sm text-text-primary transition-colors"
                >
                  <span>WebVibe Creative PH</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center gap-5 p-5 rounded-2xl bg-bg border border-stroke">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[2px] accent-gradient shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden bg-surface">
                  <img
                    src="./assets/aistudio/Gemini_Generated_Image_rsaybqrsaybqrsay_-_Copy_69138b59.jpg"
                    alt="Stephen Pascua portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display italic text-2xl text-text-primary">
                  {BRAND_DATA.fullName}
                </div>
                <div className="text-xs text-brand-blue mt-0.5">{BRAND_DATA.title}</div>
                <div className="text-xs text-muted mt-2">
                  Global remote support · IT &amp; Ops · Web Engineering
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 7. Final Conversion CTA Teaser */}
      <section className="py-16 md:py-24 border-t border-stroke bg-bg">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center">
          <ScrollReveal className="max-w-2xl mx-auto space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-muted">
              Ready to streamline?
            </p>
            <h2 className="text-4xl sm:text-6xl font-normal tracking-tight text-text-primary">
              Let&apos;s build something <span className="font-display italic">reliable.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Book a discovery call directly on Cal.com or send a tailored project brief with your scope, tools, and timeline.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <a
                href={BRAND_DATA.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-7 py-3.5 text-sm font-medium text-text-primary transition-colors"
              >
                <span>Open Project Brief Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
