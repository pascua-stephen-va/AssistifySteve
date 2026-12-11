import React from 'react';
import { ArrowUpRight, Calendar, Mail } from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
import { ContactSectionForm } from '../components/ContactSectionForm.tsx';

export const ContactPage: React.FC = () => {
  return (
    <div className="py-14 md:py-20 bg-bg">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-12">
        {/* Header & Quick Booking CTAs */}
        <header className="max-w-3xl space-y-5">
          <p className="text-xs uppercase tracking-[0.26em] text-muted">
            Get in Touch
          </p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight text-text-primary">
            Let&apos;s build something <span className="font-display italic">reliable.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Book a 1:1 discovery call directly on Cal.com or submit a project brief below. Inquiries are monitored globally across US, UK, APAC, and Australian business hours.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={BRAND_DATA.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg hover:bg-text-primary/90 px-6 py-3 text-sm font-medium transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book on Cal.com</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${BRAND_DATA.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface hover:border-brand-blue px-6 py-3 text-sm font-medium text-text-primary transition-colors"
            >
              <Mail className="w-4 h-4 text-brand-blue" aria-hidden="true" />
              <span>{BRAND_DATA.email}</span>
            </a>
          </div>
        </header>

        {/* Direct Channels + Web3Forms Brief Composer */}
        <ContactSectionForm />
      </div>
    </div>
  );
};
