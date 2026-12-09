import { useId, useState, type ChangeEvent } from 'react';
import {
  submitEnquiry,
  validateEnquiry,
  type EnquiryPayload,
  type FieldErrors,
  type SubmitResult,
} from '../lib/contact-service';

const empty: EnquiryPayload = { name: '', email: '', company: '', role: '', message: '', preferredTime: '', consent: false };

const inputBase =
  'block w-full rounded-lg border border-[#b9b7c3] bg-white px-[0.8125rem] text-[1rem] text-ink placeholder:text-[#7a7a85] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';
const labelBase = 'block text-[0.9375rem] font-medium leading-5 text-ink';

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<EnquiryPayload>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const id = (k: string) => `${uid}-${k}`;
  const set =
    (k: keyof EnquiryPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const v = e.target instanceof HTMLInputElement && e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setValues((p) => ({ ...p, [k]: v }));
      if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    };

  async function onSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setResult(null);
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(id(first))?.focus();
      return;
    }
    setSending(true);
    const r = await submitEnquiry(values);
    setSending(false);
    setResult(r);
    if (r.ok) setValues(empty);
  }

  const field = (k: keyof EnquiryPayload, label: string, opts: { required?: boolean; placeholder?: string; type?: string } = {}) => (
    <div>
      <label htmlFor={id(k)} className={labelBase}>
        {label}
        {opts.required ? ' *' : ''}
      </label>
      <input
        id={id(k)}
        name={k}
        type={opts.type ?? 'text'}
        value={values[k] as string}
        onChange={set(k)}
        placeholder={opts.placeholder}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `${id(k)}-err` : undefined}
        className={`${inputBase} mt-2 min-h-[2.625rem] ${errors[k] ? 'border-red-600' : ''}`}
      />
      {errors[k] && (
        <p id={`${id(k)}-err`} className="mt-1 text-[0.875rem] text-red-700">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Contact form"
      className="w-full max-w-[37.25rem] rounded-[1.125rem] bg-white px-[1.375rem] pb-[1.3125rem] pt-5 shadow-form lg:max-w-none lg:self-start"
    >
      <div className="flex flex-col gap-[1.1875rem]">
      {field('name', 'Name', { required: true })}
      {field('email', 'Work Email', { required: true, type: 'email' })}
      {field('company', 'Company', { placeholder: 'e.g. Acme Corp' })}
      {field('role', 'Role you’re hiring for', { required: true })}

      <div>
        <label htmlFor={id('message')} className={labelBase}>Message (optional)</label>
        <textarea
          id={id('message')}
          name="message"
          value={values.message}
          onChange={set('message')}
          placeholder="How can we help?"
          className={`${inputBase} mt-2 min-h-[5.6875rem] resize-y py-[0.625rem]`}
        />
      </div>

      {field('preferredTime', 'Preferred day, time and time zone (optional)', { placeholder: 'e.g. Tue or Thu, 2–4pm GMT / EST / GST' })}

      <div className="-mt-[0rem]">
        <div className="flex items-start gap-[0.625rem] text-[1rem] leading-6 text-ink">
          <input
            id={id('consent')}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={set('consent')}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id('consent')}-err` : undefined}
            className="mt-[0.25rem] h-4 w-4 shrink-0 rounded-[0.1875rem] border border-[#888] accent-primary"
          />
          <label htmlFor={id('consent')}>
            I agree to be contacted about my enquiry. See our{' '}
            <a href="#" className="text-primary-dark underline">Privacy Policy</a>. *
          </label>
        </div>
        {errors.consent && (
          <p id={`${id('consent')}-err`} className="mt-1 text-[0.875rem] text-red-700">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="-mt-[0.0625rem] min-h-[2.625rem] w-full rounded-full bg-primary text-[0.9875rem] font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
      >
        {sending ? 'Sending…' : 'Send enquiry'}
      </button>

      </div>

      <div role="status" aria-live="polite" className="empty:hidden">
        {result && (
          <p className={`mt-4 rounded-lg px-3 py-2 text-[0.875rem] ${result.ok ? 'bg-[#eef7ee] text-[#1d5c2b]' : 'bg-[#fdeeee] text-red-800'}`}>
            {result.message}
          </p>
        )}
      </div>
    </form>
  );
}
