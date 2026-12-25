import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { SERVICES } from '../data/services.js';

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
          Six areas of communication, each shaped around your goals. Choose one to see how it works.
        </SectionHeading>
        <ul className="ex-grid ex-v mt-12">
          {SERVICES.map((service) => (
            <li className="ex" key={service.path} data-reveal>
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
              <span className="ex-wm" aria-hidden="true">
                <Icon name={service.icon} className="h-full w-full" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
