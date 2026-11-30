export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface ContactFormValues {
  inquiryTopic: string;
  clientName: string;
  clientEmail: string;
  clientMessage: string;
  botcheck: string;
}

export interface ContactFormErrors {
  clientName?: string;
  clientEmail?: string;
  clientMessage?: string;
}

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  name: string;
  email: string;
  replyto: string;
  scope: string;
  message: string;
  botcheck: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.clientName.trim();
  const trimmedEmail = values.clientEmail.trim();
  const trimmedMessage = values.clientMessage.trim();

  if (trimmedName.length < 2) {
    errors.clientName = 'Please enter your name or company.';
  }

  if (!trimmedEmail) {
    errors.clientEmail = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.clientEmail = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.clientMessage =
      'Please share a few details about your project or support needs (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWeb3FormsPayload(
  values: ContactFormValues,
  accessKey: string
): Web3FormsPayload {
  const trimmedName = values.clientName.trim();
  const trimmedEmail = values.clientEmail.trim();
  const trimmedMessage = values.clientMessage.trim();

  return {
    access_key: accessKey.trim(),
    subject: `AssistifySteve Inquiry: ${values.inquiryTopic}${trimmedName ? ` — ${trimmedName}` : ''}`,
    from_name: 'AssistifySteve Portfolio',
    name: trimmedName,
    email: trimmedEmail,
    replyto: trimmedEmail,
    scope: values.inquiryTopic,
    message: trimmedMessage,
    botcheck: Boolean(values.botcheck),
  };
}

function buildPlainTextBrief(values: ContactFormValues): string {
  const trimmedName = values.clientName.trim() || 'Prospective Client';
  const trimmedEmail = values.clientEmail.trim();
  const trimmedMessage =
    values.clientMessage.trim() ||
    'I would like to explore working together on streamlining our operational workflows.';

  const replyLine = trimmedEmail ? `\nReply Email: ${trimmedEmail}` : '';

  return `Hi Steve,\n\nI am interested in your ${values.inquiryTopic} services.\n\nDetails: ${trimmedMessage}${replyLine}\n\nBest regards,\n${trimmedName}`;
}

export function buildFallbackMailtoHref(
  values: ContactFormValues,
  recipientEmail: string
): string {
  const trimmedName = values.clientName.trim();
  const subject = encodeURIComponent(
    `AssistifySteve Inquiry: ${values.inquiryTopic}${trimmedName ? ` (${trimmedName})` : ''}`
  );
  const body = encodeURIComponent(buildPlainTextBrief(values));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(values: ContactFormValues): string {
  return `https://wa.me/639922442290?text=${encodeURIComponent(buildPlainTextBrief(values))}`;
}

export function buildViberHref(values: ContactFormValues, baseViberUrl: string): string {
  return `${baseViberUrl}&draft=${encodeURIComponent(buildPlainTextBrief(values))}`;
}
