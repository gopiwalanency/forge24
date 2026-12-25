import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/navigation.js';
import Logo from './Logo.jsx';
import Magnetic from './Magnetic.jsx';
import ServicesDropdown from './ServicesDropdown.jsx';
import SiteMenu from './SiteMenu.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const LINK_CLASS =
  'link-underline py-1 text-[0.875rem] font-medium tracking-[0.01em] transition-colors hover:text-white text-bone/70';

// Solid once the page is scrolled; slides away when scrolling down and returns when scrolling up.
function useScrollState(paused) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const last = lastY.current;
      lastY.current = y;
      setState((old) => {
        const scrolled = y > 40;
        let { hidden } = old;
        if (y > 400 && y > last + 4 && !paused) hidden = true;
        if (y < last - 4) hidden = false;
        return scrolled === old.scrolled && hidden === old.hidden ? old : { scrolled, hidden };
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [paused]);

  return state;
}

export default function Header({ path }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, hidden } = useScrollState(menuOpen);
  const toggle = useRef(null);

  const state = `${scrolled && !menuOpen ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}`;

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-[120] border-b border-transparent transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out-expo)]${state}`}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <a
            href="/"
            className="logo-link relative z-10 block w-[8.5rem] sm:w-[9.5rem]"
            aria-label="FORGE24 home"
          >
            <Logo />
          </a>
          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <nav aria-label="Primary" className="site-nav hidden xl:block">
              <ul className="flex items-center gap-7">
                {NAV_LINKS.map((link) =>
                  link.path === '/services' ? (
                    <ServicesDropdown key={link.path} linkClass={LINK_CLASS} path={path} />
                  ) : (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        className={LINK_CLASS}
                        aria-current={path === link.path ? 'page' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <ThemeToggle />
            <Magnetic className="magnetic inline-block">
              <a href="/contact" className="btn btn-ember !min-h-11 !px-4 !py-2.5 text-sm sm:!px-5">
                <span>Send an enquiry</span>
              </a>
            </Magnetic>
            <button
              ref={toggle}
              type="button"
              className="menu-toggle group flex h-11 items-center gap-3 px-2 text-sm font-medium text-white xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span className="bar-a absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500" />
                <span className="bar-b absolute bottom-0 left-0 h-[2px] w-4/6 bg-ember transition-all duration-500" />
              </span>
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </header>
      <SiteMenu path={path} open={menuOpen} onClose={() => setMenuOpen(false)} toggleRef={toggle} />
    </>
  );
}
