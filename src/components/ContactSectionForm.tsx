import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_DATA } from '../data/portfolioData.ts';
import {
  WEB3FORMS_ENDPOINT,
  buildFallbackMailtoHref,
  buildViberHref,
  buildWeb3FormsPayload,
  buildWhatsAppHref,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/contactForm.ts';
import { Card } from './ui/card.tsx';
import { Input } from './ui/input.tsx';
import { Textarea } from './ui/textarea.tsx';
import { Button } from './ui/button.tsx';

const INQUIRY_TOPICS = [
  'Website Creation & AI Vibe Coding',
  'Executive VA & Operations',
  'IT Systems & Security',
  'Customer & Client Care',
  'Custom Workflow Automation',
];

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const ContactSectionForm: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('Website Creation & AI Vibe Coding');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<{
    topic: string;
    email: string;
  } | null>(null);

  const copyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(BRAND_DATA.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const formValues = {
    inquiryTopic,
    clientName,
    clientEmail,
    clientMessage,
    botcheck,
  };

  const emailHref = buildFallbackMailtoHref(formValues, BRAND_DATA.email);
  const whatsappHref = buildWhatsAppHref(formValues);
  const viberHref = buildViberHref(formValues, BRAND_DATA.viber);

  const clearFieldError = (field: keyof ContactFormErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
      setSubmitFeedback('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateContactForm(formValues);
    if (hasValidationErrors(errors)) {
      setFieldErrors(errors);
      setSubmitStatus('idle');
      setSubmitFeedback('');
      return;
    }

    setFieldErrors({});

    if (botcheck.trim()) {
      setSubmittedSummary({ topic: inquiryTopic, email: clientEmail.trim() });
      setSubmitStatus('success');
      setSubmitFeedback('Thanks for reaching out. Your inquiry has been received.');
      return;
    }

    const accessKey = (import.meta.env.VITE_WEB3FORMS_KEY ?? '').trim();
    if (!accessKey) {
      setSubmitStatus('error');
      setSubmitFeedback(
        'Direct web form delivery is not active yet—please send your drafted brief via Email, WhatsApp, or Viber below.'
      );
      return;
    }

    setSubmitStatus('submitting');
    setSubmitFeedback('');

    try {
      const payload = buildWeb3FormsPayload(formValues, accessKey);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setSubmittedSummary({ topic: inquiryTopic, email: clientEmail.trim() });
      setSubmitStatus('success');
      setSubmitFeedback('Your message has been delivered directly to Steve.');
      setClientName('');
      setClientEmail('');
      setClientMessage('');
      setBotcheck('');
    } catch (err) {
      setSubmitStatus('error');
      setSubmitFeedback(
        err instanceof Error && err.message
          ? `${err.message} You can also send your drafted brief directly via Email or WhatsApp below.`
          : 'Could not reach the delivery server. You can send your drafted brief directly via Email or WhatsApp below.'
      );
    }
  };

  const handleResetSuccess = () => {
    setSubmitStatus('idle');
    setSubmitFeedback('');
    setSubmittedSummary(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Direct Action Channels */}
      <Card className="lg:col-span-5 p-6">
        <h2 className="font-display italic text-2xl text-text-primary mb-1">
          Direct Action Channels
        </h2>
        <p className="text-xs text-muted mb-5">
          Monitored during executive business hours across global timezones.
        </p>

        <div className="space-y-3">
          <a
            href={BRAND_DATA.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-brand-blue/40 hover:border-brand-blue transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-brand-blue/15 border border-brand-blue/35 flex items-center justify-center text-brand-light shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] uppercase tracking-[0.15em] text-brand-blue">
                  Book a Call
                </span>
                <span className="block text-sm text-text-primary group-hover:text-brand-light transition-colors truncate">
                  Schedule on Cal.com
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-brand-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </a>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-stroke">
            <a
              href={`mailto:${BRAND_DATA.email}`}
              className="flex items-center gap-3 text-sm text-text-primary hover:text-brand-blue transition-colors min-w-0"
            >
              <div className="w-9 h-9 rounded-xl bg-surface border border-stroke flex items-center justify-center text-brand-blue shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11px] uppercase tracking-[0.15em] text-muted">
                  Email
                </span>
                <span className="block text-sm truncate">{BRAND_DATA.email}</span>
              </div>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="p-2 rounded-xl text-muted hover:text-text-primary hover:bg-surface transition-colors shrink-0"
              title="Copy Email Address"
              aria-label="Copy Email Address"
            >
              {copied ? (
                <Check className="w-4 h-4 text-brand-blue" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href={BRAND_DATA.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-stroke hover:border-brand-blue/60 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-surface border border-stroke p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="./assets/aistudio/WhatsApp_24ff4c1a.png"
                  alt="WhatsApp icon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-muted">
                  WhatsApp
                </span>
                <span className="block text-sm text-text-primary group-hover:text-brand-blue transition-colors">
                  {BRAND_DATA.displayPhone}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-text-primary" aria-hidden="true" />
          </a>

          <a
            href={BRAND_DATA.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-stroke hover:border-brand-blue/60 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-surface border border-stroke p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="./assets/aistudio/Viber_0c9c7e2c.png"
                  alt="Viber icon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-muted">
                  Viber Direct
                </span>
                <span className="block text-sm text-text-primary group-hover:text-brand-blue transition-colors">
                  {BRAND_DATA.displayPhone}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-text-primary" aria-hidden="true" />
          </a>

          <a
            href={BRAND_DATA.phone}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-stroke hover:border-brand-blue/60 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-surface border border-stroke flex items-center justify-center text-brand-blue shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-muted">
                  Mobile Direct
                </span>
                <span className="block text-sm text-text-primary group-hover:text-brand-blue transition-colors">
                  {BRAND_DATA.displayPhone}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-text-primary" aria-hidden="true" />
          </a>
        </div>
      </Card>

      {/* Right Column: Web3Forms Brief Composer */}
      <Card data-testid="contact-form-card" className="lg:col-span-7 p-6 sm:p-8">
        <div className="pb-4 border-b border-stroke mb-6">
          <h2 className="font-display italic text-2xl text-text-primary">
            Send a Project Brief
          </h2>
          <p className="text-xs text-muted mt-1">
            Submit directly here for an inbox reply, or launch your brief in WhatsApp or Viber.
          </p>
        </div>

        {submitStatus === 'success' ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-bg border border-brand-blue/40 p-6 sm:p-8 text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-blue/15 border border-brand-blue/35 text-brand-light flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display italic text-2xl text-text-primary">
                Message received
              </h3>
              <p className="text-sm text-muted max-w-md mx-auto">
                {submitFeedback}{' '}
                {submittedSummary?.email && (
                  <>
                    Steve will reply to{' '}
                    <span className="text-text-primary">{submittedSummary.email}</span>{' '}
                    regarding{' '}
                    <span className="text-text-primary">{submittedSummary.topic}</span>.
                  </>
                )}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button type="button" size="sm" onClick={handleResetSuccess}>
                Send Another Brief
              </Button>
              <a
                href={BRAND_DATA.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-surface border border-stroke hover:border-brand-blue text-text-primary text-xs sm:text-sm font-medium transition-colors"
              >
                <Calendar className="w-4 h-4 text-brand-blue" aria-hidden="true" />
                <span>Book a Discovery Call</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Hidden spam honeypot field */}
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />

            <div className="mb-5">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-muted mb-2.5">
                1. Focus Scope
              </span>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Inquiry scope">
                {INQUIRY_TOPICS.map((topic) => {
                  const isActive = inquiryTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setInquiryTopic(topic)}
                      className={`px-3.5 py-1.5 rounded-full text-xs transition-colors ${
                        isActive
                          ? 'bg-text-primary text-bg font-medium'
                          : 'bg-bg text-muted hover:text-text-primary border border-stroke'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="client-name-input"
                  className="block text-[11px] uppercase tracking-[0.2em] text-muted mb-1.5"
                >
                  2. Your Name or Company <span className="text-brand-blue">*</span>
                </label>
                <Input
                  id="client-name-input"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    clearFieldError('clientName');
                  }}
                  hasError={Boolean(fieldErrors.clientName)}
                  aria-invalid={Boolean(fieldErrors.clientName)}
                  aria-describedby={fieldErrors.clientName ? 'client-name-error' : undefined}
                  placeholder="e.g. Alex Morgan / Acme Ventures"
                />
                {fieldErrors.clientName && (
                  <p id="client-name-error" role="alert" className="text-xs text-red-400 mt-1.5">
                    {fieldErrors.clientName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="client-email-input"
                  className="block text-[11px] uppercase tracking-[0.2em] text-muted mb-1.5"
                >
                  3. Your Email <span className="text-brand-blue">*</span>
                </label>
                <Input
                  id="client-email-input"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={clientEmail}
                  onChange={(e) => {
                    setClientEmail(e.target.value);
                    clearFieldError('clientEmail');
                  }}
                  hasError={Boolean(fieldErrors.clientEmail)}
                  aria-invalid={Boolean(fieldErrors.clientEmail)}
                  aria-describedby={fieldErrors.clientEmail ? 'client-email-error' : undefined}
                  placeholder="alex@company.com"
                />
                {fieldErrors.clientEmail && (
                  <p id="client-email-error" role="alert" className="text-xs text-red-400 mt-1.5">
                    {fieldErrors.clientEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="mb-5">
              <label
                htmlFor="client-message-input"
                className="block text-[11px] uppercase tracking-[0.2em] text-muted mb-1.5"
              >
                4. Key Project or Support Details <span className="text-brand-blue">*</span>
              </label>
              <Textarea
                id="client-message-input"
                name="message"
                rows={4}
                required
                value={clientMessage}
                onChange={(e) => {
                  setClientMessage(e.target.value);
                  clearFieldError('clientMessage');
                }}
                hasError={Boolean(fieldErrors.clientMessage)}
                aria-invalid={Boolean(fieldErrors.clientMessage)}
                aria-describedby={fieldErrors.clientMessage ? 'client-message-error' : undefined}
                placeholder="Tell Steve about your timezone, website goals, weekly support hours needed, or timeline..."
              />
              {fieldErrors.clientMessage && (
                <p id="client-message-error" role="alert" className="text-xs text-red-400 mt-1.5">
                  {fieldErrors.clientMessage}
                </p>
              )}
            </div>

            {submitStatus === 'error' && submitFeedback && (
              <div
                role="alert"
                className="mb-5 rounded-2xl bg-red-500/10 border border-red-400/35 px-4 py-3.5 text-xs text-text-primary/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitFeedback}</span>
                </div>
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-surface border border-stroke hover:border-brand-blue text-text-primary font-medium whitespace-nowrap shrink-0 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-blue" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="gap-2"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-bg border border-stroke hover:border-brand-blue text-text-primary text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <img
                  src="./assets/aistudio/WhatsApp_24ff4c1a.png"
                  alt=""
                  className="w-4 h-4 object-contain"
                />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={viberHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-bg border border-stroke hover:border-brand-blue text-text-primary text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <img
                  src="./assets/aistudio/Viber_0c9c7e2c.png"
                  alt=""
                  className="w-4 h-4 object-contain"
                />
                <span>Chat on Viber</span>
              </a>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
};
