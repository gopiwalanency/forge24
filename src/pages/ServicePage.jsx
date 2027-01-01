import { useRef } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import PlanBand from '../components/PlanBand.jsx';
import { SERVICES } from '../data/services.js';
import usePageMotion from '../hooks/usePageMotion.js';

function Photo({ service }) {
  const { src, alt } = service.photo;
  return (
    <figure className="sv-art brand-dark scn-bg">
      <span className="sv-photo">
        <img src={src} alt={alt} width="800" height="640" decoding="async" />
      </span>
      <span className="sv-art-ic">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
    </figure>
  );
}

// Each service shows its four steps in its own way. The designs are in styles.css, under ".sx-...".
const LOOKS = {
  brand: 'sx-brand',
  social: 'sx-social',
  press: 'sx-press',
  stage: 'sx-stage brand-dark',
  reputation: 'sx-rep',
};

function Step({ look, step, index }) {
  const number = (
    <span className="sx-n" aria-hidden="true">
      0{index + 1}
    </span>
  );
  if (look === 'social') {
    return (
      <li className="sx-s" data-reveal>
        <div className="sx-bar" aria-hidden="true">
          {number}
          <i />
        </div>
        <div className="sx-pic">
          <h3 className="sx-t">{step.title}</h3>
        </div>
        <div className="sx-act" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />
          </svg>
        </div>
        <p className="sx-d">{step.text}</p>
      </li>
    );
  }
  return (
    <li className="sx-s" data-reveal>
      {look === 'reputation' ? (
        <span className="sx-ring" style={{ '--v': `${(index + 1) * 25}%` }} aria-hidden="true">
          {number}
        </span>
      ) : (
        number
      )}
      <div>
        <h3 className="sx-t">{step.title}</h3>
        <p className="sx-d">{step.text}</p>
      </div>
    </li>
  );
}

export default function ServicePage({ service, onEnquire }) {
  const ref = useRef(null);
  usePageMotion(ref);
  const { how } = service;
  const others = SERVICES.filter((item) => item !== service);

  return (
    <div ref={ref}>
      <section className="sv-hero relative isolate overflow-hidden bg-ink" aria-labelledby="sv-title">
        <div className="fh-bg" aria-hidden="true">
          <span className="fh-glow" />
        </div>
        <div
          className={`shell${service.photoFirst ? ' hero-flip' : ''} grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}
        >
          <div className="lg:col-span-7" data-hero-in>
            <Breadcrumbs parents={[{ path: '/services', label: 'Services' }]} current={service.name} />
            <p className="eyebrow mt-6">Services</p>
            <h1 id="sv-title" className="display sv-title mt-4 text-white">
              {service.title[0]} <span className="accent">{service.title[1]}</span>
            </h1>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-bone/75">{service.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" arrow onClick={onEnquire}>
                Start a conversation
              </Button>
              <Button href="#how-it-works" variant="ghost">
                How it works
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5" data-hero-in style={{ '--d': '.15s' }}>
            <Photo service={service} />
          </div>
        </div>
      </section>
      <section id="how-it-works" className="sv-sec bg-ink" aria-labelledby="sv-how">
        <div className={`shell sx ${LOOKS[how.look]}`}>
          <div className="sx-head" data-reveal>
            <div>
              <p className="eyebrow">How it works</p>
              <h2 id="sv-how" className="display sv-h2 mt-3 text-white" data-reveal-heading>
                {how.title[0]} <span className="accent">{how.title[1]}</span>
              </h2>
            </div>
            <div className="sv-writeup">
              {how.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <ol className="sx-l">
            {how.steps.map((step, i) => (
              <Step key={step.title} look={how.look} step={step} index={i} />
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-sec bg-ink" aria-labelledby="sv-others">
        <div className="shell">
          <div className="sv-head" data-reveal>
            <p className="eyebrow">More services</p>
            <h2 id="sv-others" className="display sv-h2 mt-3 text-white" data-reveal-heading>
              Explore other <span className="accent">services.</span>
            </h2>
            <p className="mt-3 max-w-xl text-bone/70">
              Most reputations are built with more than one service. Here is how the rest fit together.
            </p>
          </div>
          <ul className="sv-others mt-8" data-reveal>
            {others.map((item) => (
              <li key={item.path}>
                <a href={item.path} className="sv-o">
                  <span className="sv-o-ic">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="sv-o-t">{item.name}</span>
                  <span aria-hidden="true" className="sv-o-ar">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PlanBand id="sv-plan-title" />
    </div>
  );
}
