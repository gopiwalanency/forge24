import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import { BENEFITS } from '../data/content.js';
import useScene from '../hooks/useScene.js';
import { cardRail } from '../lib/sectionScenes.js';

// Photo cards that move sideways as the page scrolls.
export default function WhyPr() {
  const rail = useScene(cardRail);
  return (
    <div ref={rail} className="f24-rail" id="why-pr">
      <Section aria-labelledby="why-title">
        <div className="shell">
          <div className="f24-track">
            <div className="text-center">
              <p className="eyebrow">Why it matters</p>
              <h2 id="why-title" className="display display-lg mx-auto mt-4 max-w-[18ch] text-white">
                What good marketing <span className="accent">stands{'\u00a0'}for.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-bone/70">
                The strongest attention is <b className="f24-hl">earned.</b> Anything paid is clearly labelled
                as paid. Over time, good marketing gives you four things.
              </p>
              <p className="f24-ai mt-4 text-sm text-ash">Illustrative images.</p>
              <ol className="f24-four" aria-hidden="true">
                {BENEFITS.map((item, i) => (
                  <li key={item.title}>
                    <span>0{i + 1}</span>
                    {item.title}
                  </li>
                ))}
              </ol>
            </div>
            <ul className="bn-grid bn-4 mt-12">
              {BENEFITS.map((item) => (
                <li className="bn" key={item.title}>
                  <img
                    className={`f24-pic f24-pic-${item.title.toLowerCase()}`}
                    src={item.photo}
                    alt={item.alt}
                    width="1261"
                    height="944"
                    decoding="async"
                  />
                  <span className="bn-ic">
                    <Icon name={item.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.75rem] uppercase leading-none text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-bone/70">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
