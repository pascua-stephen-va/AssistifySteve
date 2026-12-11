import React from 'react';
import { ContactSectionForm } from '../components/ContactSectionForm.tsx';

export const ContactPage: React.FC = () => {
  return (
    <div className="py-14 md:py-20 bg-bg">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 space-y-12">
        {/* Header */}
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
        </header>

        {/* Direct Channels + Web3Forms Brief Composer */}
        <ContactSectionForm />
      </div>
    </div>
  );
};
