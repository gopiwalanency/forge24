import { useLayoutEffect, useRef, useState } from 'react';
import { INDUSTRY_ART } from '../art/industries/index.js';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { INDUSTRIES, SECTORS } from '../data/industries.js';
import { reducedMotion, ScrollTrigger } from '../lib/motion.js';

const KEY_STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

function IndustryTabs() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabs = useRef([]);

  const select = (index, focus) => {
    setActive(index);
    setTouched(true);
    const tab = tabs.current[index];
    if (focus) tab.focus();
    const bar = tab.parentNode;
    if (bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: tab.offsetLeft - 16, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const onKeyDown = (event) => {
    let next = null;
    const count = INDUSTRIES.length;
    if (event.key in KEY_STEPS) next = (active + KEY_STEPS[event.key] + count) % count;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = count - 1;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  // Panels differ in height, so sections below may have moved.
  useLayoutEffect(() => {
    if (touched) ScrollTrigger.refresh();
  }, [active, touched]);

  return (
    <div className="pp mt-12" data-reveal>
      <div className="pp-tabs" role="tablist" aria-label="Who we serve" onKeyDown={onKeyDown}>
        {INDUSTRIES.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`pp-tab-${item.id}`}
            aria-controls={`pp-${item.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="pp-tab"
            onClick={() => select(i)}
          >
            <span className="pp-ava">
              <Icon name={item.icon} className="h-[18px] w-[18px]" />
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className="pp-stage">
        {INDUSTRIES.map((item, i) => {
          const Art = INDUSTRY_ART[item.id];
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`pp-${item.id}`}
              aria-labelledby={`pp-tab-${item.id}`}
              className={`pp-panel${touched && i === active ? ' pp-in' : ''}`}
              data-pp-hidden={i === active ? undefined : ''}
            >
              <div className="pp-photo scn-bg">
                <Art />
                <p className="pp-cap" aria-hidden="true">
                  <span className="pp-for">For</span>
                  {item.caption}
                </p>
              </div>
              <div className="pp-copy">
                <p className="editorial text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.1] text-white">
                  {item.title}
                </p>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-bone/75">{item.text}</p>
                {item.tags && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li className="sector" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-8">
                  <Button href="/contact" arrow>
                    {item.cta}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Industries({ titleAs }) {
  return (
    <Section id="who-we-work-with" aria-labelledby="audiences-title">
      <div className="shell">
        <SectionHeading
          id="audiences-title"
          as={titleAs}
          eyebrow="Industries"
          title="Built for founders, experts and"
          accent="growing brands."
        >
          Choose who you are to see what we would do for you.
        </SectionHeading>
        <IndustryTabs />
        <div className="mt-12 text-center" data-reveal>
          <p className="text-sm text-ash">Across sectors including</p>
          <ul className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
            {SECTORS.map((sector) => (
              <li className="sector" key={sector}>
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
