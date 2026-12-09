/**
 * Contact submission service (Phase 1: local demonstration only).
 *
 * Nothing is sent anywhere. Phase 2 can replace the body of `submitEnquiry`
 * (e.g. with a Wix Headless call) without touching the UI component.
 */
export interface EnquiryPayload {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
  preferredTime: string;
  consent: boolean;
}

export interface SubmitResult {
  ok: boolean;
  /** True when the message was NOT actually delivered to the business. */
  demo: boolean;
  message: string;
}

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(p: EnquiryPayload): FieldErrors {
  const e: FieldErrors = {};
  if (!p.name.trim()) e.name = 'Please enter your name.';
  if (!p.email.trim()) e.email = 'Please enter your work email.';
  else if (!EMAIL_RE.test(p.email.trim())) e.email = 'Please enter a valid email address.';
  if (!p.role.trim()) e.role = 'Please tell us which role you’re hiring for.';
  if (!p.consent) e.consent = 'Please agree to be contacted about your enquiry.';
  return e;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitResult> {
  const errors = validateEnquiry(payload);
  if (Object.keys(errors).length) return { ok: false, demo: true, message: 'Please fix the highlighted fields.' };
  await new Promise((r) => setTimeout(r, 400));
  return {
    ok: true,
    demo: true,
    message: 'Demo only: your enquiry passed validation but was not sent. No backend is connected yet.',
  };
}
