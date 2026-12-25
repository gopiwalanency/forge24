import { CONFIG, WHATSAPP_URL } from '../config.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function WhatsAppIcon({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2z" />
    </svg>
  );
}

function slotContent(kind, linkClass) {
  if (kind === 'email' && CONFIG.email) {
    return (
      <a href={`mailto:${CONFIG.email}`} className={linkClass}>
        {CONFIG.email}
      </a>
    );
  }
  if (kind === 'whatsapp-link' && WHATSAPP_URL) {
    return (
      <a href={WHATSAPP_URL} className={linkClass} {...external}>
        WhatsApp
      </a>
    );
  }
  if (kind === 'whatsapp-button' && WHATSAPP_URL) {
    return (
      <a href={WHATSAPP_URL} className="btn btn-ghost" {...external}>
        <WhatsAppIcon className="h-5 w-5" />
        <span>Message us on WhatsApp</span>
      </a>
    );
  }
  if (kind === 'socials') {
    return Object.entries(CONFIG.socials)
      .filter(([, url]) => url)
      .map(([label, url]) => (
        <a key={label} href={url} className={linkClass} {...external}>
          {label}
        </a>
      ));
  }
  return null;
}

// Shows a contact detail from src/config.js. While it is empty the stylesheet
// hides the surrounding row (see [data-slot-host]).
export default function ContactSlot({ kind, className, linkClass }) {
  return (
    <span className={className} data-contact-slot={kind}>
      {slotContent(kind, linkClass)}
    </span>
  );
}
