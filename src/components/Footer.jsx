import { WHATSAPP_URL } from '../config.js';
import { NAV_LINKS } from '../data/navigation.js';
import { SERVICES } from '../data/services.js';
import ContactSlot, { WhatsAppIcon } from './ContactSlot.jsx';
import Logo from './Logo.jsx';

const LINK_CLASS = 'link-underline hover:text-white';

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="mb-5 text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-3 text-sm text-ash">
        {links.map((link) => (
          <li key={link.path}>
            <a href={link.path} className={LINK_CLASS}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink text-bone">
      <div className="shell pb-10 pt-16 md:pt-24">
        <p className="footer-tag display text-center text-white" aria-hidden="true">
          Built for the <span className="accent">Bold.</span>
        </p>
        <div className="mt-16 grid gap-14 border-t border-white/10 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="/" className="block w-[min(100%,22rem)]" aria-label="FORGE24 home">
              <Logo loading="lazy" />
            </a>
            <p className="editorial mt-8 text-3xl text-white md:text-4xl">Built for the Bold.</p>
            <p className="mt-2 text-ash">Reputations forged to carry weight.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <LinkColumn title="Site" links={[{ path: '/', label: 'Home' }, ...NAV_LINKS]} />
            <LinkColumn title="Services" links={SERVICES.map((s) => ({ path: s.path, label: s.name }))} />
            <div>
              <h2 className="mb-5 text-sm font-semibold text-white">Contact</h2>
              <ul className="space-y-3 text-sm text-ash">
                <li>
                  <a href="/contact" className={LINK_CLASS}>
                    Send an enquiry
                  </a>
                </li>
                <li data-slot-host>
                  <ContactSlot kind="email" linkClass="link-underline break-all hover:text-white" />
                </li>
                <li data-slot-host>
                  <ContactSlot kind="whatsapp-link" linkClass={LINK_CLASS} />
                </li>
                <li data-slot-host>
                  <ContactSlot kind="socials" className="flex flex-col gap-3" linkClass={LINK_CLASS} />
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span>{new Date().getFullYear()}</span> FORGE24. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className={LINK_CLASS}>
              Privacy
            </a>
            <a href="#main" className={LINK_CLASS}>
              Back to top
            </a>
          </div>
        </div>
      </div>
      {WHATSAPP_URL && (
        <a
          href={WHATSAPP_URL}
          className="wa-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message FORGE24 on WhatsApp"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="wa-label">WhatsApp us</span>
        </a>
      )}
    </footer>
  );
}
