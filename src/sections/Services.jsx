import { Fragment } from 'react';
import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { SERVICES } from '../data/services.js';

const INTRO = 'Eight areas of communication, each shaped around your goals. Choose one to see how it works.';
const COPIES = [1, 2];

function ServiceCard({ service, className, ...props }) {
  return (
    <li className={className} {...props}>
      <img
        className="f24-spic"
        src={service.photo.card}
        alt={service.photo.alt}
        width="640"
        height="940"
        decoding="async"
      />
      <span className="ex-ic">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="ex-t">
        <a href={service.path} className="ex-a">
          {service.name}
        </a>
      </h3>
      <p className="ex-d">{service.tagline}.</p>
      <span className="ex-link" aria-hidden="true">
        →
      </span>
    </li>
  );
}

function RibbonText({ className }) {
  return (
    <span className={className}>
      {COPIES.map((copy) => (
        <Fragment key={copy}>
          Every side of how you are <i>seen and heard.</i>
          {'\u00a0 '}
        </Fragment>
      ))}
    </span>
  );
}

// The turning cards on the home page (moved by src/lib/homeScene.js).
export function ServicesScene() {
  return (
    <>
      <div className="f24-ribbon" aria-hidden="true">
        <div className="f24-ribbon-in">
          <RibbonText className="f24-ghost" />
          <RibbonText className="f24-sharp" />
        </div>
      </div>
      <section id="f24-services" aria-labelledby="services-title">
        <h2 id="services-title" className="sr-only">
          Every side of how you are seen and heard.
        </h2>
        <div className="f24-note">
          <p className="eyebrow">Expertise</p>
          <p>{INTRO}</p>
        </div>
        <div className="f24-scene">
          <ul className="f24-prism ex-v">
            {SERVICES.map((service) => (
              <ServiceCard key={service.path} service={service} className="ex f24-face" />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

// The Services page: the same cards, all in view.
export default function Services({ titleAs }) {
  return (
    <Section id="services" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeading
          id="services-title"
          as={titleAs}
          eyebrow="Expertise"
          title="Every side of how you are"
          accent="seen and heard."
        >
          {INTRO}
        </SectionHeading>
        <ul className="service-cards ex-v mt-12">
          {SERVICES.map((service) => (
            <ServiceCard key={service.path} service={service} className="ex" data-reveal />
          ))}
        </ul>
      </div>
    </Section>
  );
}
