import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/services.js';
import { finePointer } from '../lib/motion.js';
import Icon from './Icon.jsx';

export default function ServicesDropdown({ linkClass, path }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const button = useRef(null);
  const closeTimer = useRef(0);
  const hoveredAt = useRef(0);

  const change = (next) => {
    clearTimeout(closeTimer.current);
    setOpen(next);
  };

  useEffect(() => {
    const onClick = (event) => {
      if (!ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const hover = finePointer && {
    onMouseEnter: () => {
      if (!open) hoveredAt.current = Date.now();
      change(true);
    },
    onMouseLeave: () => {
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => setOpen(false), 160);
    },
  };

  return (
    <li
      ref={ref}
      className="nav-dd"
      data-open={open ? '' : undefined}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        change(false);
        button.current.focus();
      }}
      onBlur={(event) => {
        if (!ref.current.contains(event.relatedTarget)) change(false);
      }}
      {...hover}
    >
      <a
        href="/services"
        className={linkClass}
        aria-current={path.startsWith('/services') ? 'page' : undefined}
        onClick={() => change(false)}
      >
        Services
      </a>
      <button
        ref={button}
        type="button"
        className="nav-dd-btn nav-dd-toggle"
        aria-label="Show all services"
        aria-expanded={open}
        aria-controls="nav-dd-services"
        // A click right after hover-opening keeps the panel open instead of closing it.
        onClick={() => change(Date.now() - hoveredAt.current < 600 || !open)}
      >
        <svg
          viewBox="0 0 24 24"
          className="nav-dd-chev"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div
        id="nav-dd-services"
        className="nav-dd-panel"
        onClick={(event) => {
          if (event.target.closest('a')) change(false);
        }}
      >
        <ul className="nav-dd-grid">
          {SERVICES.map((service) => (
            <li key={service.path}>
              <a
                href={service.path}
                className="nav-dd-item"
                aria-current={path === service.path ? 'page' : undefined}
              >
                <span className="nav-dd-ic">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="nav-dd-name">{service.name}</span>
                  <span className="nav-dd-desc">{service.tagline}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-dd-foot">
          <p>Not sure which you need? Tell us your goal and we'll suggest a plan.</p>
          <a href="/services" className="nav-dd-all">
            See all services <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </li>
  );
}
