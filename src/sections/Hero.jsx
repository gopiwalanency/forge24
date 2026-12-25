import logo from '../assets/logo.svg';
import Section from '../components/Section.jsx';
import { REEL_CARDS } from '../data/content.js';

// The reel scrolls by half its width, so the cards are listed twice to loop.
const REEL = [...REEL_CARDS, ...REEL_CARDS];

export default function Hero({ visible }) {
  return (
    <Section className="hero" visible={visible}>
      <div className="wrap">
        <p className="marker">PR &amp; Strategic Communications</p>
        <h1>
          <span className="sr-only">FORGE24</span>
          <img className="hero-logo" src={logo} alt="" width="1514" height="254" />
        </h1>
        <p className="bold">Built for the Bold.</p>
        <p className="tagline">Reputations forged to carry weight.</p>
        <p className="lede">
          We shape stories, build credibility and create meaningful visibility for people and businesses that
          deserve to be recognised.
        </p>
        <div className="cta">
          <a href="#contact" className="btn">
            Let’s Build Your Reputation
          </a>
          <a href="#services" className="btn ghost">
            Explore Our Services
          </a>
        </div>
      </div>
      <div className="reel" aria-hidden="true">
        <div className="rt">
          {REEL.map((card, i) => (
            <div className="rc" key={i}>
              <img loading="lazy" src={card.image} alt="" />
              <span className="tag">{card.tag}</span>
              <h3>
                <span />
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
