import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { EDGE_POINTS } from '../data/content.js';

export default function Edge({ visible }) {
  return (
    <Section id="edge" visible={visible} style={{ background: 'var(--card)' }}>
      <Reveal className="wrap">
        <div className="eyebrow">The Forge Edge</div>
        <h2>Because we don’t just build brands, we strengthen trust</h2>
        <ol className="edge">
          {EDGE_POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
