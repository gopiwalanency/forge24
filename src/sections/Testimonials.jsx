import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { TESTIMONIALS } from '../data/content.js';

export default function Testimonials({ visible }) {
  return (
    <Section visible={visible}>
      <Reveal className="wrap">
        <div className="eyebrow">Kind words</div>
        <h2>What clients say</h2>
        <div className="grid">
          {TESTIMONIALS.map((item) => (
            <div className="card tq" key={item.source}>
              {item.quote}
              <small>{item.source}</small>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
