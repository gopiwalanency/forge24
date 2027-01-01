import { LOGO_GLYPHS } from '../data/logoGlyphs.js';

const FIRST_LINE = (
  <>
    Every name <br />
    has a <b className="f24-hl">story.</b>
  </>
);
const SECOND_LINE = (
  <>
    We forge it <br />
    into <b className="f24-hl">trust.</b>
  </>
);

// The last part of the home page scene (moved by src/lib/homeScene.js, which adds the sparks).
export function AboutScene() {
  return (
    <>
      <div className="f24-rim" aria-hidden="true" />
      <section className="f24-ink" aria-labelledby="about-title">
        <h2 id="about-title" className="sr-only">
          About FORGE24
        </h2>
        <p className="f24-say f24-say-a">{FIRST_LINE}</p>
        <p className="f24-say f24-say-b">{SECOND_LINE}</p>
      </section>
    </>
  );
}

// The same statement, standing still, at the top of the About page.
function Statement() {
  return (
    <section className="about-hero brand-dark" aria-labelledby="about-title">
      <h1 id="about-title" className="about-hero-text">
        <span className="sr-only">About FORGE24. Every name has a story. We forge it into trust.</span>
        <span aria-hidden="true">{FIRST_LINE}</span>
        <svg viewBox="1113.5 4 394 239.5" aria-hidden="true" focusable="false">
          {LOGO_GLYPHS.filter((glyph) => glyph.kind === 'accent').map((glyph) => (
            <path key={glyph.d} d={glyph.d} />
          ))}
        </svg>
        <span aria-hidden="true">{SECOND_LINE}</span>
      </h1>
    </section>
  );
}

// statement: true on the About page. The home page shows it as a scene instead.
export default function About({ statement = false }) {
  return (
    <>
      {statement && <Statement />}
      <section id="about" className="sec bg-ink" aria-label="About us">
        <div className="shell">
          <p className="eyebrow">About us</p>
          <div className="ab2" data-reveal>
            <p className="ab2-lede">
              FORGE24 is a PR and marketing agency in Vadodara that helps brands, businesses and their leaders
              get <em>seen, understood and trusted.</em>
            </p>
            <div className="ab2-cols">
              <p>
                Our name is our method. To forge is to shape something with heat, skill and patience until it{' '}
                <b className="f24-hl">lasts.</b> And 24? Your audience never switches off, so your story has
                to stand strong at every hour.
              </p>
              <p>
                Brand, content, social, media and reputation speak here with{' '}
                <b className="f24-hl">one voice.</b> Independent specialists carry out the work and we bring
                them together, so you have one point of contact, clear updates and results reported exactly as
                they are.
              </p>
            </div>
            <div className="ab2-foot">
              <ul className="ab-tags" aria-label="What we work on">
                {['Brand', 'Content', 'Social', 'Media', 'Reputation'].map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <p className="ab-std">
                <span>Accurate claims</span>
                <span>Clear disclosures</span>
                <span>Honest reporting</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
