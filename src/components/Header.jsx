import { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';
import { SERVICES } from '../data/content.js';
import useTheme from '../hooks/useTheme.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleTheme = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeOnLink = (event) => {
    if (event.target.closest('a')) setOpen(false);
  };

  return (
    <header className={scrolled ? 'is-scrolled' : undefined}>
      <div className="wrap">
        <nav>
          <a href="#home" className="logo" aria-label="FORGE24 home">
            <img src={logo} alt="FORGE24" width="1514" height="254" />
          </a>
          <button
            type="button"
            className="icon-btn menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="links"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
          <div className={open ? 'links open' : 'links'} id="links" onClick={closeOnLink}>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <div className="dd">
              <a href="#public-media-relations">Insights ▾</a>
              <div className="dm">
                <a href="#public-media-relations">Public Media Relations</a>
              </div>
            </div>
            <div className="dd">
              <a href="#services">Services ▾</a>
              <div className="dm">
                {SERVICES.map((service) => (
                  <a key={service.slug} href={`#${service.slug}`}>
                    {service.title}
                  </a>
                ))}
              </div>
            </div>
            <a href="#contact">Contact</a>
            <a href="#contact" className="btn">
              Get in Touch
            </a>
            <button type="button" className="icon-btn" aria-label="Toggle light or dark mode" onClick={toggleTheme}>
              ◐
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
