import { FAQS, SERVICES } from '../data/content.js';

export default function ServiceDetail({ service }) {
  return (
    <section id="svcpage">
      <div className="wrap">
        <div className="eyebrow">Service 0{SERVICES.indexOf(service) + 1}</div>
        <h2>{service.title}</h2>
        <p className="lead">
          {service.summary} Every engagement is tailored to your goals, audience and timeline.
        </p>
        <div className="grid">
          {service.deliverables.map((item) => (
            <div className="card" key={item}>
              <h3>{item}</h3>
              <p>Planned, executed and measured by senior PR specialists.</p>
            </div>
          ))}
        </div>
        <h2 style={{ marginTop: 56, fontSize: '2.2rem' }}>Frequently asked</h2>
        <div style={{ marginTop: 16 }}>
          {FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: 28 }}>
          <a className="btn" href="#contact">
            Discuss this service
          </a>
        </p>
      </div>
    </section>
  );
}
