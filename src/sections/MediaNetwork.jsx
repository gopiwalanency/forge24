import { Fragment, useEffect, useRef, useState } from 'react';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { MEDIA_ROWS } from '../data/media.js';

function LogoCard({ logo, copy }) {
  return (
    <li
      aria-hidden={copy || undefined}
      className="chamfer group relative flex h-24 w-[14rem] shrink-0 flex-col justify-between bg-white px-5 py-3 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 md:h-28 md:w-[16.5rem]"
    >
      <span className="flex flex-1 items-center justify-center">
        <img
          loading="lazy"
          decoding="async"
          src={logo.src}
          alt={copy ? '' : logo.name}
          className="max-h-11 w-auto max-w-[85%] object-contain md:max-h-12"
        />
      </span>
      <span className="flex items-center justify-end text-xs text-smoke">
        <span aria-hidden="true" className="h-px w-6 bg-ember transition-all duration-500 group-hover:w-12" />
      </span>
    </li>
  );
}

// Four copies of each row, so no gap can appear on very wide screens.
const COPIES = [0, 1, 2, 3];

// Two moving rows of logos. They rest while nobody can see them. On touch screens, hold a finger down to pause them.
function LogoRails() {
  const [paused, setPaused] = useState(false);
  const band = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => band.current.classList.toggle('f24-off', !entry.isIntersecting),
      { rootMargin: '150px 0px' },
    );
    observer.observe(band.current);
    return () => observer.disconnect();
  }, []);

  const pause = () => {
    clearTimeout(timer.current);
    setPaused(true);
  };
  const resume = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPaused(false), 1200);
  };

  return (
    <div
      ref={band}
      className="logo-band marquee-wrap mt-12"
      role="region"
      aria-label="Publications we approach"
      data-reveal
      onTouchStart={pause}
      onTouchEnd={resume}
      onTouchCancel={resume}
    >
      {MEDIA_ROWS.map((row, i) => (
        <div className={`logo-row${paused ? ' is-paused' : ''}`} key={i}>
          <ul
            className="marquee gap-3 pr-3"
            data-reverse={row.reverse}
            style={{ '--marquee-speed': row.speed }}
          >
            {COPIES.map((copy) => (
              <Fragment key={copy}>
                {row.logos.map((logo) => (
                  <LogoCard key={logo.name} logo={logo} copy={copy > 0} />
                ))}
              </Fragment>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function MediaNetwork({ titleAs }) {
  return (
    <Section id="media-network" aria-labelledby="media-title" className="relative overflow-hidden">
      <div className="shell">
        <SectionHeading
          id="media-title"
          as={titleAs}
          eyebrow="Outreach"
          title="Your story deserves the"
          accent="right platform."
        >
          Across print, digital and broadcast, we pitch your story to the editors and platforms your audience
          reads, watches and trusts. Coverage is never guaranteed.
        </SectionHeading>
      </div>
      <LogoRails />
      <div className="shell mt-8">
        <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-ash">
          Logos show the kinds of platforms we approach on your behalf and are trademarks of their respective
          owners. These publications are not partners of FORGE24 and do not endorse us. Earned coverage
          depends on each publication's own editorial decision and is never guaranteed. Where a client chooses
          a sponsored placement, we say so up front, and it is published under the publication's own
          paid-content label.
        </p>
      </div>
    </Section>
  );
}
