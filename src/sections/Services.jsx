import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { SERVICES } from '../data/content.js';

export default function Services({ visible }) {
  return (
    <Section
      id="services"
      visible={visible}
      style={{ background: 'linear-gradient(var(--card),var(--bg))' }}
    >
      <div className="wrap">
        <div className="eyebrow">What we do</div>
        <h2>Six ways we forge your reputation</h2>
        <div className="grid">
          {SERVICES.map((service, i) => (
            <Reveal className="card" key={service.slug}>
              <div className="n">0{i + 1}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ul>
                {service.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="more" href={`#${service.slug}`}>
                Learn more →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
