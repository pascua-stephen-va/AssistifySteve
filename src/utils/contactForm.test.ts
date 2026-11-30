import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFallbackMailtoHref,
  buildViberHref,
  buildWeb3FormsPayload,
  buildWhatsAppHref,
  hasValidationErrors,
  validateContactForm,
  type ContactFormValues,
} from './contactForm';

const VALID_VALUES: ContactFormValues = {
  inquiryTopic: 'Website Creation & AI Vibe Coding',
  clientName: 'Alex Morgan',
  clientEmail: 'alex@acme.co',
  clientMessage: 'Looking to redesign our agency landing page and automate client onboarding.',
  botcheck: '',
};

test('validateContactForm rejects empty or invalid fields with helpful messages', () => {
  const errors = validateContactForm({
    inquiryTopic: 'Executive VA & Operations',
    clientName: ' ',
    clientEmail: 'not-an-email',
    clientMessage: 'Too short',
    botcheck: '',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.clientName);
  assert.equal(errors.clientEmail, 'Please enter a valid email address.');
  assert.ok(errors.clientMessage);
});

test('validateContactForm flags missing email distinctly from malformed email', () => {
  const errors = validateContactForm({
    ...VALID_VALUES,
    clientEmail: '   ',
  });

  assert.equal(errors.clientEmail, 'Please enter your email address.');
  assert.equal(errors.clientName, undefined);
  assert.equal(errors.clientMessage, undefined);
});

test('validateContactForm passes valid input cleanly', () => {
  const errors = validateContactForm(VALID_VALUES);
  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('buildWeb3FormsPayload creates a trimmed payload with replyto, subject, and honeypot flag', () => {
  const payload = buildWeb3FormsPayload(
    {
      ...VALID_VALUES,
      clientName: '  Alex Morgan  ',
      clientEmail: '  alex@acme.co  ',
      clientMessage: '  Need help building a fast WebVibe site.  ',
    },
    '  test-access-key-123  '
  );

  assert.equal(payload.access_key, 'test-access-key-123');
  assert.equal(
    payload.subject,
    'AssistifySteve Inquiry: Website Creation & AI Vibe Coding — Alex Morgan'
  );
  assert.equal(payload.from_name, 'AssistifySteve Portfolio');
  assert.equal(payload.name, 'Alex Morgan');
  assert.equal(payload.email, 'alex@acme.co');
  assert.equal(payload.replyto, 'alex@acme.co');
  assert.equal(payload.scope, 'Website Creation & AI Vibe Coding');
  assert.equal(payload.message, 'Need help building a fast WebVibe site.');
  assert.equal(payload.botcheck, false);
});

test('buildFallbackMailtoHref, buildWhatsAppHref, and buildViberHref encode details cleanly', () => {
  const mailto = buildFallbackMailtoHref(VALID_VALUES, 'steve@webvi.be');
  assert.ok(mailto.startsWith('mailto:steve@webvi.be?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Alex Morgan')));
  assert.ok(mailto.includes(encodeURIComponent('alex@acme.co')));

  const whatsapp = buildWhatsAppHref(VALID_VALUES);
  assert.ok(whatsapp.startsWith('https://wa.me/639922442290?text='));
  assert.ok(whatsapp.includes(encodeURIComponent('Website Creation & AI Vibe Coding')));

  const viber = buildViberHref(VALID_VALUES, 'viber://chat?number=%2B639922442290');
  assert.ok(viber.startsWith('viber://chat?number=%2B639922442290&draft='));
  assert.ok(viber.includes(encodeURIComponent('Alex Morgan')));
});
