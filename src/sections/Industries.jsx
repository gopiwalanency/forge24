import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { INDUSTRIES, SECTORS } from '../data/industries.js';
import useScene from '../hooks/useScene.js';
import { sectorWall, wanderingNames } from '../lib/sectionScenes.js';

export default function Industries({ titleAs }) {
  const names = useScene(wanderingNames);
  const wall = useScene(sectorWall);

  return (
    <Section id="who-we-work-with" aria-labelledby="audiences-title">
      <div className="shell">
        <SectionHeading
          id="audiences-title"
          as={titleAs}
          eyebrow="Industries"
          title="Built for founders, experts and"
          accent="growing brands."
        />
        <ul ref={names} className="pp-tabs f24-names mt-12" aria-label="Who we serve">
          {INDUSTRIES.map((item) => (
            <li className="pp-tab" key={item.label}>
              <span className="pp-ava">
                <Icon name={item.icon} className="h-[18px] w-[18px]" />
              </span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div ref={wall} className="f24-wall">
        <p className="f24-wall-t">
          Across <i>Sectors</i>
        </p>
        <div className="f24-wall-view">
          <ul className="f24-wall-ring">
            {SECTORS.map((sector) => (
              <li className="sector" key={sector.name} style={{ '--ink': sector.ink }}>
                <img src={sector.art} alt="" draggable="false" />
                <span className="f24-sname">{sector.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
