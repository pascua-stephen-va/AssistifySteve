import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Calendar } from 'lucide-react';
import {
  BRAND_DATA,
  CREDIBILITY_STATS,
  EXPERIENCE_PILLARS,
  TOOLS_DATA,
  WORKFLOW_PROCESS,
} from '../data/portfolioData.ts';
import { ToolsMatrix } from '../components/ToolsMatrix.tsx';
import { Card } from '../components/ui/card.tsx';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-14 md:py-20 bg-bg">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-16">
        {/* Top Profile & Bio Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Portrait & Credential Card */}
          <Card className="lg:col-span-5 p-6 sm:p-7 space-y-5">
            <div className="rounded-2xl bg-bg border border-stroke p-6 flex flex-col items-center text-center">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[2px] mb-5 accent-gradient shrink-0">
                <div className="w-full h-full rounded-full bg-surface overflow-hidden">
                  <img
                    src="./assets/aistudio/Gemini_Generated_Image_rsaybqrsaybqrsay_-_Copy_69138b59.jpg"
                    alt="Stephen Pascua — IT, Admin VA & AI Vibe Coding Website Builder"
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>
              </div>

              <h1 className="font-display italic text-4xl text-text-primary mb-1">
                {BRAND_DATA.fullName}
              </h1>
              <p className="text-xs text-brand-blue uppercase tracking-[0.18em] mb-3">
                {BRAND_DATA.title}
              </p>
              <p className="text-xs text-muted max-w-xs">&ldquo;{BRAND_DATA.tagline}&rdquo;</p>
            </div>

            <div className="p-4 rounded-2xl bg-bg border border-stroke">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-surface border border-stroke flex items-center justify-center text-brand-blue shrink-0">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-brand-blue">
                    Credibility Anchor
                  </div>
                  <div className="text-sm font-medium text-text-primary mt-0.5">
                    {BRAND_DATA.credibilityAnchor}
                  </div>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    National Competency Certification in specialized executive administration, ICT systems, and virtual team mentorship.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              {CREDIBILITY_STATS.map((stat) => (
                <div key={stat.label} className="p-3 rounded-xl bg-bg border border-stroke">
                  <div className="font-display italic text-2xl text-text-primary tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-muted leading-tight mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Narrative & 4 Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <header>
              <p className="text-xs uppercase tracking-[0.26em] text-muted mb-3">
                About &amp; Resume
              </p>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary leading-[1.1] mb-6">
                Turning chaotic, disconnected workflows into{' '}
                <span className="font-display italic">structured systems.</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
                <p>
                  With over{' '}
                  <strong className="text-text-primary font-medium">
                    10+ years of hands-on industry experience
                  </strong>
                  , Stephen &ldquo;Steve&rdquo; Pascua operates at the intersection of technical IT rigor, executive operations, AI vibe coding &amp; website building, and operational coaching.
                </p>
                <p>
                  From untangling sprawling Google Workspace and Microsoft 365 permissions to authoring airtight SOPs and shipping high-converting websites through{' '}
                  <a
                    href={BRAND_DATA.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-primary underline decoration-brand-blue/60 underline-offset-4 hover:text-brand-light transition-colors"
                  >
                    WebVibe Creative PH
                  </a>
                  , every digital asset and workflow is engineered for zero-friction consistency.
                </p>
                <p>
                  As a certified TESDA Virtual Assistant Services Level III Coach / Trainer, Steve doesn&apos;t just execute tasks—he builds custom web tools and upskills remote teams so operational infrastructure scales sustainably.
                </p>
              </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <Card key={pillar.id} className="p-5">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-brand-blue mb-1">
                    {pillar.subtitle}
                  </span>
                  <h3 className="font-display italic text-2xl text-text-primary mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-6 py-3 text-sm font-medium transition-colors"
              >
                <span>Explore Featured Systems</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={BRAND_DATA.social.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-surface hover:border-brand-blue px-5 py-3 text-sm text-text-primary transition-colors"
              >
                <span>View Upwork Profile</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-surface hover:border-brand-blue px-5 py-3 text-sm text-text-primary transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Operating Methodology */}
        <section className="pt-8 border-t border-stroke">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.26em] text-muted mb-2">
              Operating Playbook
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-text-primary">
              How systems get <span className="font-display italic">built &amp; adopted</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORKFLOW_PROCESS.map((step) => (
              <Card key={step.step} className="p-5">
                <span className="text-xs font-mono text-brand-blue block mb-2">{step.step}</span>
                <h3 className="font-display italic text-2xl text-text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">{step.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Full 19-Platform Interactive Stack */}
        <section className="pt-8 border-t border-stroke">
          <div className="max-w-2xl mb-8">
            <p className="text-xs uppercase tracking-[0.26em] text-muted mb-2">
              Tech Stack &amp; Proficiency
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-text-primary mb-3">
              Tools I <span className="font-display italic">work with</span>
            </h2>
            <p className="text-sm sm:text-base text-muted">
              {TOOLS_DATA.length} production platforms across AI Copilots, Vibe Coding, Cloud Workspaces, Work Management, and CRM. Click any card for workflow details.
            </p>
          </div>

          <ToolsMatrix />
        </section>

        {/* Bottom CTA */}
        <Card className="p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display italic text-3xl text-text-primary mb-1.5">
              Want Steve in your corner?
            </h2>
            <p className="text-sm text-muted max-w-xl">
              Available for executive IT/admin retainers, team AI workflow setup, and WebVibe Creative PH website engagements.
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
              <span>Book Discovery Call</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg hover:border-brand-blue px-6 py-3 text-sm font-medium text-text-primary transition-colors"
            >
              <span>Contact Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
