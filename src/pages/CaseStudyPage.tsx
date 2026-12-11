import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
} from 'lucide-react';
import {
  BRAND_DATA,
  getAdjacentProjects,
  getProjectBySlug,
} from '../data/portfolioData.ts';
import { WORK_IMAGES } from '../data/visualAssets.ts';
import { Card } from '../components/ui/card.tsx';
import { Badge } from '../components/ui/badge.tsx';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="py-24 bg-bg">
        <div className="max-w-[800px] mx-auto px-6 text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.26em] text-muted">404 · Case Study</p>
          <h1 className="text-4xl sm:text-5xl font-display italic text-text-primary">
            System not found
          </h1>
          <p className="text-sm sm:text-base text-muted">
            The requested project slug does not match an active case study. Explore the full archive below.
          </p>
          <div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg px-6 py-3 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Browse All Systems</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const artwork = WORK_IMAGES[project.id];
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="py-12 md:py-16 bg-bg">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-text-primary transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/work" className="hover:text-text-primary transition-colors">
            Work
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-text-primary truncate">{project.title}</span>
        </nav>

        {/* Case Study Header */}
        <header className="mb-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="accent">System {project.step}</Badge>
            <Badge variant="outline">{project.category}</Badge>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display italic tracking-tight text-text-primary">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-text-primary/85 max-w-3xl leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-6 py-3 text-sm font-medium transition-colors"
            >
              <span>Launch {project.title}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-6 py-3 text-sm font-medium text-text-primary transition-colors"
            >
              <Calendar className="w-4 h-4 text-brand-blue" aria-hidden="true" />
              <span>Request Similar Build</span>
            </Link>
          </div>
        </header>

        {/* Key Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <Card className="p-4">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-1">
              Role
            </span>
            <span className="text-sm font-medium text-text-primary">{project.role}</span>
          </Card>
          <Card className="p-4">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-1">
              Engagement Type
            </span>
            <span className="text-sm font-medium text-text-primary">{project.badge}</span>
          </Card>
          <Card className="p-4">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-1">
              Status &amp; Delivery
            </span>
            <span className="text-sm font-medium text-text-primary">{project.timeline}</span>
          </Card>
        </div>

        {/* Visual Showcase */}
        <div className="rounded-3xl overflow-hidden border border-stroke bg-surface mb-12 aspect-[16/9]">
          {artwork ? (
            <img
              src={artwork}
              alt={`${project.title} production interface showcase`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-surface via-bg to-surface flex items-center justify-center">
              <Layers className="w-12 h-12 text-muted" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Problem / Solution / Outcome Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <Card className="p-6">
            <span className="block text-xs uppercase tracking-[0.2em] text-muted mb-2">
              01 · Problem
            </span>
            <p className="text-sm text-text-primary/85 leading-relaxed">{project.problem}</p>
          </Card>
          <Card className="p-6 border-brand-blue/35">
            <span className="block text-xs uppercase tracking-[0.2em] text-brand-blue mb-2">
              02 · Solution
            </span>
            <p className="text-sm text-text-primary/85 leading-relaxed">{project.solution}</p>
          </Card>
          <Card className="p-6">
            <span className="block text-xs uppercase tracking-[0.2em] text-muted mb-2">
              03 · Outcome
            </span>
            <p className="text-sm text-text-primary/85 leading-relaxed">{project.outcome}</p>
          </Card>
        </section>

        {/* Capabilities & Stack */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <Card className="lg:col-span-7 p-6 sm:p-8">
            <h2 className="font-display italic text-2xl sm:text-3xl text-text-primary mb-5">
              Key Capabilities Delivered
            </h2>
            <ul className="space-y-3">
              {project.capabilities.map((cap, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-text-primary/85">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display italic text-2xl text-text-primary mb-3">
                Core Impact
              </h2>
              <p className="text-sm text-text-primary/90 leading-relaxed p-4 rounded-2xl bg-bg border border-stroke">
                {project.impactMetric}
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-muted mb-2.5">
                Stack &amp; Architecture
              </h3>
              <p className="text-sm text-text-primary font-medium">
                {project.stackTags.join(' · ')}
              </p>
            </div>

            <a
              href={BRAND_DATA.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-stroke bg-bg hover:border-brand-blue px-5 py-2.5 text-xs sm:text-sm font-medium text-text-primary transition-colors"
            >
              <Calendar className="w-4 h-4 text-brand-blue" aria-hidden="true" />
              <span>Book Architecture Walkthrough</span>
            </a>
          </Card>
        </section>

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="pt-8 border-t border-stroke grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            {prev && (
              <Link
                to={`/work/${prev.slug}`}
                className="group flex items-center justify-between p-5 rounded-2xl border border-stroke bg-surface/65 hover:border-brand-blue/50 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-1">
                    Previous System
                  </span>
                  <span className="block font-display italic text-2xl text-text-primary group-hover:text-brand-light truncate">
                    {prev.title}
                  </span>
                </div>
                <ArrowLeft className="w-4 h-4 text-muted group-hover:text-text-primary shrink-0 ml-3" aria-hidden="true" />
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link
                to={`/work/${next.slug}`}
                className="group flex items-center justify-between p-5 rounded-2xl border border-stroke bg-surface/65 hover:border-brand-blue/50 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-muted mb-1">
                    Next System
                  </span>
                  <span className="block font-display italic text-2xl text-text-primary group-hover:text-brand-light truncate">
                    {next.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted group-hover:text-text-primary shrink-0 ml-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
};
