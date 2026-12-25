import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/navigation.js';
import { SERVICES } from '../data/services.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import { pauseScroll, resumeScroll } from '../lib/scroll.js';
import ContactSlot from './ContactSlot.jsx';

const ITEM_CLASS =
  'group flex items-baseline gap-4 py-0.5 font-display text-[clamp(1.9rem,5.5vw,3.4rem)] uppercase leading-[1] transition-colors text-bone hover:text-white';
const CLOSED = 'polygon(0 0, 100% 0, 100% 0, 0 0)';
const OPEN = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';

function ItemLabel({ children }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="h-[3px] w-6 shrink-0 self-center transition-all duration-500 bg-white/15 group-hover:w-10 group-hover:bg-ember"
      />
      <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
        {children}
      </span>
    </>
  );
}

function ServicesGroup({ path }) {
  const [open, setOpen] = useState(false);
  const list = useRef(null);

  useLayoutEffect(() => {
    if (!open || reducedMotion) return undefined;
    const tween = gsap.fromTo(
      list.current.children,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.03, ease: 'power2.out' },
    );
    return () => tween.revert();
  }, [open]);

  return (
    <li className="overflow-hidden" data-mm>
      <div data-menu-item className="mm-row">
        <a href="/services" className={ITEM_CLASS} aria-current={path === '/services' ? 'page' : undefined}>
          <ItemLabel>Services</ItemLabel>
        </a>
        <button
          type="button"
          className="mm-toggle text-bone hover:text-white"
          aria-label="Show all services"
          aria-expanded={open}
          aria-controls="mm-services"
          onClick={() => setOpen(!open)}
        >
          <span className="mm-plus" aria-hidden="true" />
        </button>
      </div>
      <ul ref={list} id="mm-services" className="mm-sub" hidden={!open}>
        {SERVICES.map((service) => (
          <li key={service.path}>
            <a
              href={service.path}
              className="mm-sub-link"
              aria-current={path === service.path ? 'page' : undefined}
            >
              {service.name}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

// Full-screen menu for phones and tablets.
export default function SiteMenu({ path, open, onClose, toggleRef }) {
  const ref = useRef(null);
  const wasOpen = useRef(false);

  useLayoutEffect(() => {
    const menu = ref.current;
    if (!open) {
      if (!wasOpen.current) return;
      wasOpen.current = false;
      if (reducedMotion) {
        menu.style.visibility = 'hidden';
        return;
      }
      gsap.to(menu, {
        clipPath: CLOSED,
        duration: 0.6,
        ease: 'expo.inOut',
        overwrite: true,
        onComplete: () => {
          menu.style.visibility = 'hidden';
        },
      });
      return;
    }
    wasOpen.current = true;
    menu.style.visibility = 'visible';
    if (!reducedMotion) {
      const items = menu.querySelectorAll('[data-menu-item]');
      const fades = menu.querySelectorAll('[data-menu-fade]');
      gsap.fromTo(
        menu,
        { clipPath: CLOSED },
        { clipPath: OPEN, duration: 0.75, ease: 'expo.inOut', overwrite: true },
      );
      gsap.fromTo(
        items,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.3 },
      );
      gsap.fromTo(fades, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.55 });
    }
    menu.querySelector('a, button').focus({ preventScroll: true });
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    pauseScroll();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      resumeScroll();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
        toggleRef.current.focus();
      }
      if (event.key !== 'Tab') return;
      // Keep keyboard focus inside the open menu.
      const links = [...ref.current.querySelectorAll('a[href], button:not([disabled])')];
      const stops = [toggleRef.current, ...links.filter((el) => el.offsetParent !== null)];
      const index = stops.indexOf(document.activeElement);
      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        stops.at(-1).focus();
      } else if (!event.shiftKey && index === stops.length - 1) {
        event.preventDefault();
        stops[0].focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose, toggleRef]);

  return (
    <div
      ref={ref}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className="brushed fixed inset-0 z-[110] overflow-y-auto bg-ink text-bone"
      style={{ visibility: 'hidden' }}
      data-lenis-prevent=""
      onClick={(event) => {
        if (event.target.closest('a')) onClose();
      }}
    >
      <div className="shell grid min-h-full gap-12 pb-12 pt-[calc(var(--header-h)+2.5rem)] lg:grid-cols-12">
        <nav aria-label="Menu" className="lg:col-span-8">
          <ul className="space-y-1">
            {[{ path: '/', label: 'Home' }, ...NAV_LINKS].map((link) =>
              link.path === '/services' ? (
                <ServicesGroup key={link.path} path={path} />
              ) : (
                <li key={link.path} className="overflow-hidden">
                  <a
                    href={link.path}
                    data-menu-item
                    className={ITEM_CLASS}
                    aria-current={path === link.path ? 'page' : undefined}
                  >
                    <ItemLabel>{link.label}</ItemLabel>
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div
          data-menu-fade
          className="flex flex-col justify-end gap-8 border-t border-white/10 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          <p className="editorial text-3xl text-white">Built for the Bold.</p>
          <div className="space-y-3 text-sm" data-slot-row>
            <p className="text-ash">Start a conversation</p>
            <div data-slot-host>
              <ContactSlot kind="email" linkClass="link-underline block text-lg text-white" />
            </div>
            <div data-slot-host>
              <ContactSlot kind="whatsapp-link" linkClass="link-underline block text-lg text-white" />
            </div>
          </div>
          <a href="/contact" className="btn btn-ember self-start">
            <span>Send an enquiry</span>
          </a>
        </div>
      </div>
    </div>
  );
}
