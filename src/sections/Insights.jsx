import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { INSIGHTS } from '../data/content.js';

export default function Insights({ visible }) {
  return (
    <Section id="insights" visible={visible} style={{ background: 'var(--card)' }}>
      <Reveal className="wrap">
        <div className="eyebrow">Insights</div>
        <h2>Public Media Relations</h2>
        <p className="lead">
          Strong media relationships turn your story into credible, earned coverage. We connect brands with the
          right journalists, editors and platforms.
        </p>
        <div className="grid">
          {INSIGHTS.map((item) => (
            <div className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
