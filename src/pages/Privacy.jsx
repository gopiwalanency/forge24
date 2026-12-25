import { useRef } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Button from '../components/Button.jsx';
import { PRIVACY, PRIVACY_UPDATED } from '../data/privacy.js';
import usePageMotion from '../hooks/usePageMotion.js';

export default function Privacy() {
  const ref = useRef(null);
  usePageMotion(ref);

  return (
    <div ref={ref}>
      <section className="sv-hero relative isolate overflow-hidden bg-ink" aria-labelledby="sv-title">
        <div className="fh-bg" aria-hidden="true">
          <span className="fh-glow" />
        </div>
        <div className="shell grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7" data-hero-in>
            <Breadcrumbs current="Privacy notice" />
            <p className="eyebrow mt-6">Legal</p>
            <h1 id="sv-title" className="display sv-title mt-4 text-white">
              Privacy <span className="accent">notice</span>
            </h1>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-bone/75">
              How FORGE24 collects and uses the personal data you share through this website, written in plain
              words under India's Digital Personal Data Protection Act, 2023.
            </p>
          </div>
        </div>
      </section>
      <section id="privacy-details" className="sv-sec bg-ink" aria-labelledby="sv-how">
        <div className="shell">
          <div className="sv-head" data-reveal>
            <p className="eyebrow">Last updated: {PRIVACY_UPDATED}</p>
            <h2 id="sv-how" className="display sv-h2 mt-3 text-white">
              Your data, <span className="accent">your choice.</span>
            </h2>
            <div className="sv-writeup">
              {PRIVACY.map((item) => (
                <p key={item.title}>
                  <strong className="text-white">{item.title}</strong> {item.text}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <Button href="/contact" variant="ghost">
              Back to contact
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
