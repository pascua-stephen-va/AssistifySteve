import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Globe,
  HeartHandshake,
  Terminal,
} from 'lucide-react';
import { BRAND_DATA, SERVICES_DATA, WORKFLOW_PROCESS } from '../data/portfolioData.ts';
import { SolutionMatcher } from '../components/SolutionMatcher.tsx';
import { Accordion } from '../components/ui/accordion.tsx';
import { Badge } from '../components/ui/badge.tsx';
import { Card } from '../components/ui/card.tsx';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="w-5 h-5 text-brand-blue" aria-hidden="true" />,
  Briefcase: <Briefcase className="w-5 h-5 text-brand-blue" aria-hidden="true" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-brand-blue" aria-hidden="true" />,
  Globe: <Globe className="w-5 h-5 text-brand-blue" aria-hidden="true" />,
};

export const ServicesPage: React.FC = () => {
  return (
    <div className="py-14 md:py-20 bg-bg">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-16">
        {/* Page Header */}
        <header className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
            Services &amp; Scope
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-text-primary mb-4">
            Operational rigor &amp; <span className="font-display italic">web execution</span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Whether stabilizing cloud tenant permissions, clearing executive operational debt, or launching a flagship website via WebVibe Creative PH, every engagement follows clear deliverables and documented handoffs.
          </p>
        </header>

        {/* 4 Service Pillars with Expandable Scope & Deliverables */}
        <section aria-label="Service disciplines" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service) => (
            <Card key={service.id} className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-bg border border-stroke flex items-center justify-center shrink-0">
                    {SERVICE_ICONS[service.icon] || <Terminal className="w-5 h-5 text-brand-blue" />}
                  </div>
                  <Badge variant="outline">{service.tag}</Badge>
                </div>

                <h2 className="font-display italic text-3xl text-text-primary mb-2.5">
                  {service.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  {service.summary}
                </p>

                <Accordion
                  defaultOpenId="scope"
                  items={[
                    {
                      id: 'scope',
                      title: `Core Operational Scope (${service.scope.length})`,
                      content: (
                        <ul className="space-y-2">
                          {service.scope.map((line, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-primary/85">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      ),
                    },
                    {
                      id: 'deliverables',
                      title: `Key Deliverables (${service.deliverables.length})`,
                      content: (
                        <ul className="space-y-2">
                          {service.deliverables.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-primary/85">
                              <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ),
                    },
                  ]}
                />
              </div>

              <div className="pt-4 border-t border-stroke flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-text-primary hover:text-brand-light transition-colors"
                >
                  <span>Inquire on this scope</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                {service.externalUrl && (
                  <a
                    href={service.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm text-brand-light hover:underline"
                  >
                    <span>{service.externalLabel || 'Learn more'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Card>
          ))}
        </section>

        {/* How We Work / 4-Step Delivery Process */}
        <section className="pt-8 border-t border-stroke">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.26em] text-muted mb-2">
              Engagement Cadence
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-text-primary">
              From audit to <span className="font-display italic">documented handoff</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_PROCESS.map((item) => (
              <Card key={item.step} className="p-5">
                <span className="text-xs font-mono text-brand-blue block mb-2">{item.step}</span>
                <h3 className="font-display italic text-2xl text-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">{item.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Solution Matcher */}
        <section id="fit-matcher" className="pt-8 border-t border-stroke">
          <div className="max-w-2xl mb-8">
            <p className="text-xs uppercase tracking-[0.26em] text-muted mb-2">
              Interactive Solution Matcher
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary mb-3">
              Find your <span className="font-display italic">fit</span>
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Describe your current workflow bottleneck or web build goal to preview a matched service tier, stack, and 3-phase execution plan.
            </p>
          </div>

          <SolutionMatcher />
        </section>

        {/* Final Services CTA */}
        <Card className="p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display italic text-3xl text-text-primary mb-1.5">
              Ready to delegate or build?
            </h2>
            <p className="text-sm text-muted max-w-xl">
              Book a discovery call to walk through your current systems, or send a quick brief to get a scoped plan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND_DATA.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-6 py-3 text-sm font-medium transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book a Discovery Call</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg hover:border-brand-blue px-6 py-3 text-sm font-medium text-text-primary transition-colors"
            >
              <span>Send Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
