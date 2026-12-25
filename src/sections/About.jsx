import Counter from '../components/Counter.jsx';
import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { STATS, VALUES } from '../data/content.js';

export default function About({ visible }) {
  return (
    <Section id="about" visible={visible}>
      <Reveal className="wrap">
        {(inView) => (
          <>
            <div className="eyebrow">Who we are</div>
            <h2>Years of shaping brand perception across India</h2>
            <p className="lead">
              We go beyond visibility. Forge 24 combines media relations, content and data-led strategy to build
              reputations that hold up under pressure. (Sample figures below, edit them to match your agency.)
            </p>
            <div className="stats">
              {STATS.map((stat) => (
                <div className="stat" key={stat.label}>
                  <Counter value={stat.value} start={inView} />
                  {stat.label}
                </div>
              ))}
            </div>
            <div className="grid">
              {VALUES.map((value) => (
                <div className="card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </Reveal>
    </Section>
  );
}
