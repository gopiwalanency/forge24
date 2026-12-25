import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import Section from '../components/Section.jsx';
import { PROCESS_TABS, STEPS } from '../data/content.js';

export default function Process({ visible }) {
  const [active, setActive] = useState(0);
  const tab = PROCESS_TABS[active];

  return (
    <Section id="process" visible={visible}>
      <Reveal className="wrap">
        <div className="eyebrow">How we work</div>
        <h2>A partnership built in four stages</h2>
        <div className="tabs" role="tablist">
          {PROCESS_TABS.map((item, i) => (
            <button
              type="button"
              className="tab"
              role="tab"
              key={item.title}
              aria-selected={i === active}
              onClick={() => setActive(i)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="panel" role="tabpanel">
          <h3>{tab.title}</h3>
          <p style={{ color: 'var(--mute)', margin: '8px 0 0' }}>{tab.text}</p>
          <ul>
            {tab.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="steps">
          {STEPS.map((step) => (
            <div className="step" key={step.title}>
              <b>{step.title}</b>
              <span>{step.text}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
