import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { SERVICES } from '../data/content.js';

export default function Contact({ visible }) {
  const [sent, setSent] = useState(false);

  // TODO: the form is not connected to anything yet. It only shows the
  // thank-you message; the enquiry is not emailed or saved.
  const onSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  };

  return (
    <Section id="contact" visible={visible}>
      <Reveal className="wrap">
        <div className="eyebrow">Need an appointment?</div>
        <h2>Let’s start the conversation</h2>
        <p className="lead">Tell us about your brand and we’ll get back within one business day.</p>
        <form onSubmit={onSubmit}>
          <div className="row">
            <input required placeholder="Your name" aria-label="Name" />
            <input required type="email" placeholder="Email" aria-label="Email" />
          </div>
          <div className="row">
            <input placeholder="Phone" aria-label="Phone" />
            <input placeholder="Company" aria-label="Company" />
          </div>
          <select aria-label="Service">
            <option value="">Select a service</option>
            {SERVICES.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
          </select>
          <textarea rows="4" required placeholder="How can we help?" aria-label="Message" />
          <button className="btn" type="submit">
            Send message
          </button>
          <div id="ok" role="status" style={sent ? { display: 'block' } : undefined}>
            Thank you! We’ll be in touch shortly.
          </div>
        </form>
      </Reveal>
    </Section>
  );
}
