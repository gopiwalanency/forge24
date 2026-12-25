import { useRef, useState } from 'react';
import { SERVICE_ART } from '../art/services/index.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import PlanBand from '../components/PlanBand.jsx';
import { SERVICES } from '../data/services.js';
import usePageMotion from '../hooks/usePageMotion.js';

// The illustration sits underneath and shows if the photo cannot load.
function Artwork({ service }) {
  const [failed, setFailed] = useState(false);
  const { photo } = service;
  const Art = SERVICE_ART[service.path];
  return (
    <figure className={`sv-art brand-dark scn-bg${failed || !photo ? ' no-photo' : ''}`}>
      <Art />
      {photo && (
        <span className="sv-photo">
          <img
            src={photo.src}
            alt={photo.alt}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        </span>
      )}
      <span className="sv-art-ic">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      {photo && (
        <figcaption className="sv-credit">
          Illustrative photo ·{' '}
          <a href={photo.credit} target="_blank" rel="noopener">
            Unsplash
          </a>
        </figcaption>
      )}
    </figure>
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
        <div className="shell grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7" data-hero-in>
            <Breadcrumbs parents={[{ path: '/services', label: 'Services' }]} current={service.name} />
            <p className="eyebrow mt-6">Service</p>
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
            <Artwork service={service} />
          </div>
        </div>
      </section>
      <section id="how-it-works" className="sv-sec bg-ink" aria-labelledby="sv-how">
        <div className="shell">
          <div className="sv-head" data-reveal>
            <p className="eyebrow">How it works</p>
            <h2 id="sv-how" className="display sv-h2 mt-3 text-white" data-reveal-heading>
              {how.title[0]} <span className="accent">{how.title[1]}</span>
            </h2>
            <div className="sv-writeup">
              {how.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <ol className="sv-steps mt-8">
            {how.steps.map((step, i) => (
              <li className="sv-step" key={step.title} data-reveal>
                <span className="sv-step-n" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="sv-step-t">{step.title}</h3>
                <p className="sv-step-d">{step.text}</p>
              </li>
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
              Most reputations are built with more than one. Here is how the rest fit together.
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
