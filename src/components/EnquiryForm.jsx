import { useEffect, useRef, useState } from 'react';
import { CONFIG, WHATSAPP_URL } from '../config.js';
import { SERVICES } from '../data/services.js';
import { EMPTY_ENQUIRY } from '../lib/enquiry.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-\s\d]{7,20}$/;
const FIELD_ORDER = ['name', 'email', 'phone', 'service', 'message', 'consent'];

function validate(values) {
  const errors = {};
  if (values.name.length < 2) errors.name = 'Enter your full name.';
  if (!EMAIL.test(values.email)) errors.email = 'Enter a valid email address, like name@company.com.';
  if (!PHONE.test(values.phone) || values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Enter a phone number with country code, like +91 98xxxxxxxx.';
  }
  if (!values.service) errors.service = 'Choose what you would like help with.';
  if (values.message.length < 20) errors.message = 'Tell us a little more: at least 20 characters.';
  if (!values.consent) errors.consent = 'Please tick the box so we can use your details to reply.';
  return errors;
}

async function sendEnquiry(values) {
  const { endpoint, accessKey } = CONFIG.form;
  const subject = `New enquiry: ${values.service} (${values.name})`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company || 'Not given',
      interest: values.service,
      consent: 'Given on the website form',
      message: values.message,
      subject,
      _subject: subject,
      _replyto: values.email,
      replyto: values.email,
      from_name: 'FORGE24 Website',
      ...(accessKey && { access_key: accessKey }),
    }),
  });
  const data = await response.json().catch(() => ({}));
  return response.ok && data.success !== false && data.ok !== false;
}

function FieldError({ id, children }) {
  return (
    <p id={id} className={`field-error mt-2 text-sm text-[#ff8293]${children ? '' : ' hidden'}`}>
      {children}
    </p>
  );
}

function DirectContact() {
  const links = [];
  if (CONFIG.email) {
    links.push(
      <span key="email">
        by email at{' '}
        <a className="underline" href={`mailto:${CONFIG.email}`}>
          {CONFIG.email}
        </a>
      </span>,
    );
  }
  if (WHATSAPP_URL) {
    links.push(
      <span key="whatsapp">
        on{' '}
        <a className="underline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </span>,
    );
  }
  if (!links.length) return null;
  return (
    <p className="mt-2 text-bone/80">
      You can also reach us directly {links[0]}
      {links[1] && <> or {links[1]}</>}.
    </p>
  );
}

function Success({ onReset }) {
  const ref = useRef(null);
  useEffect(() => ref.current.focus(), []);
  return (
    <div ref={ref} role="status" tabIndex={-1} className="chamfer chamfer-lg bg-charcoal p-10 md:p-14">
      <p className="text-sm text-ember-text">Enquiry sent</p>
      <p className="mt-4 font-display text-[clamp(2.6rem,5vw,4rem)] uppercase leading-[0.9] text-white">
        Thank you. Your enquiry is with us.
      </p>
      <p className="mt-5 max-w-md text-bone/75">
        We've received your details and will reply by email or phone.
      </p>
      <button type="button" className="btn btn-ghost mt-8" onClick={onReset}>
        <span>Send another enquiry</span>
      </button>
    </div>
  );
}

// The answers are owned by App.jsx, so they are kept while visitors move between pages.
export default function EnquiryForm({ values, onChange }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [failure, setFailure] = useState('');
  const form = useRef(null);
  const startedAt = useRef(0);
  const refocus = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
    if (refocus.current && status === 'idle') form.current.elements.name.focus();
    if (status !== 'sending') refocus.current = status === 'sent';
  }, [status]);

  const trimmed = (next) =>
    Object.fromEntries(Object.entries(next).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]));

  const change = (event) => {
    const { name, type, checked, value } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const next = { ...values, [name]: nextValue };
    onChange(next);
    if (errors[name]) setErrors(validate(trimmed(next)));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    setFailure('');
    const { elements } = event.currentTarget;
    const entry = trimmed(values);
    const found = validate(entry);
    setErrors(found);
    const firstError = FIELD_ORDER.find((name) => found[name]);
    if (firstError) {
      elements[firstError].focus();
      return;
    }
    if (elements.website.value || Date.now() - startedAt.current < 2500) {
      setFailure("This submission looked automated, so it wasn't sent. Wait a few seconds and try again.");
      return;
    }
    if (!CONFIG.form.endpoint) {
      setFailure(
        "Online enquiries aren't set up yet, so your message wasn't sent. Please contact us directly.",
      );
      return;
    }
    setStatus('sending');
    try {
      if (await sendEnquiry(entry)) {
        onChange(EMPTY_ENQUIRY);
        setStatus('sent');
        return;
      }
      setFailure("Your enquiry couldn't be delivered. Please try again, or contact us directly.");
    } catch {
      setFailure(
        "Your enquiry couldn't be sent because the connection failed. Check your connection and try again.",
      );
    }
    setStatus('idle');
  };

  if (status === 'sent') return <Success onReset={() => setStatus('idle')} />;

  const sending = status === 'sending';
  const invalid = (name) =>
    errors[name] ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` } : undefined;
  const input = (name, label, type, autoComplete, required = true) => (
    <div>
      <label htmlFor={name} className="block text-sm text-ash">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="field"
        required={required}
        aria-required={required || undefined}
        value={values[name]}
        onChange={change}
        {...invalid(name)}
      />
      <FieldError id={`${name}-error`}>{errors[name]}</FieldError>
    </div>
  );

  return (
    <form ref={form} noValidate aria-label="Enquiry form" className="relative" onSubmit={submit}>
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
        {input('name', 'Full name', 'text', 'name')}
        {input('email', 'Email address', 'email', 'email')}
        {input('phone', 'Phone number', 'tel', 'tel')}
        {input(
          'company',
          <>
            Company / Brand <span className="text-bone/40">(optional)</span>
          </>,
          'text',
          'organization',
          false,
        )}
        <div className="md:col-span-2">
          <label htmlFor="service" className="block text-sm text-ash">
            What would you like help with?
          </label>
          <select
            id="service"
            name="service"
            required
            className="field"
            value={values.service}
            onChange={change}
            {...invalid('service')}
          >
            <option value="" disabled>
              Choose one
            </option>
            {[...SERVICES.map((item) => item.name), 'Not sure yet'].map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <FieldError id="service-error">{errors.service}</FieldError>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className="block text-sm text-ash">
            Brief description of requirements
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows="4"
            placeholder="What's the story, who do you need to reach, and is there a deadline?"
            className="field placeholder:text-bone/30"
            value={values.message}
            onChange={change}
            {...invalid('message')}
          />
          <FieldError id="message-error">{errors.message}</FieldError>
        </div>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-ash">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              className="consent-box mt-1"
              checked={values.consent}
              onChange={change}
              {...invalid('consent')}
            />
            <span>
              I agree that FORGE24 may use these details to reply to my enquiry, as set out in the{' '}
              <a href="/privacy" className="underline underline-offset-2 hover:text-white">
                privacy notice
              </a>
              . I can withdraw this at any time.
            </span>
          </label>
          <FieldError id="consent-error">{errors.consent}</FieldError>
        </div>
        <button
          type="submit"
          className="btn btn-ember min-w-[15rem] disabled:cursor-wait disabled:opacity-70"
          disabled={sending}
        >
          <span>{sending ? 'Sending enquiry…' : 'Start the conversation'}</span>
          <span
            aria-hidden="true"
            className={`h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent${sending ? '' : ' hidden'}`}
          />
        </button>
      </div>
      <div aria-live="assertive" className="mt-6">
        {failure && (
          <div role="alert" className="border-l-2 border-ember bg-ember/10 p-5 text-sm text-white">
            <p className="font-semibold">{failure}</p>
            <DirectContact />
          </div>
        )}
      </div>
    </form>
  );
}
