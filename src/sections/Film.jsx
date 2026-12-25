import FilmScene from '../art/FilmScene.jsx';
import Button from '../components/Button.jsx';
import { FILM_CHAPTERS } from '../data/content.js';
import useFilm from '../hooks/useFilm.js';
import useMediaQuery from '../hooks/useMediaQuery.js';

const pad = (n) => String(n).padStart(2, '0');

function Player() {
  const film = useFilm(FILM_CHAPTERS);
  const narrow = useMediaQuery('(max-width: 40rem)');

  return (
    <figure
      className="film fh-film"
      data-film
      data-playing={film.playing}
      data-hero-in
      style={{ '--d': '.24s' }}
    >
      <div ref={film.stage} className="fm-stage brand-dark scn-bg">
        <FilmScene ref={film.svg} viewBox={narrow ? '196 40 1344 840' : '0 0 1600 900'} />
        <div className="fm-end" hidden={!film.ended}>
          <p className="fm-end-t">Ready to be found?</p>
          <div className="fm-end-b">
            <Button href="/contact" arrow>
              Send an enquiry
            </Button>
            <button type="button" className="btn btn-ghost text-white" onClick={film.replay}>
              <span>Watch again</span>
            </button>
          </div>
        </div>
      </div>
      <figcaption className="fm-bar">
        <div className="fm-row">
          <button
            type="button"
            className="fm-play"
            aria-label={film.playing ? 'Pause film' : 'Play film'}
            onClick={film.toggle}
          >
            <svg viewBox="0 0 24 24" className="fm-i-pause h-5 w-5" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
            <svg viewBox="0 0 24 24" className="fm-i-play h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </button>
          <div className="fm-caps">
            {FILM_CHAPTERS.map((chapter, i) => (
              <p className="fm-cap" key={chapter.name} hidden={i !== film.chapter}>
                <span className="fm-cap-n">
                  {pad(i + 1)}
                  <span>/{pad(FILM_CHAPTERS.length)}</span>
                </span>
                <span>
                  <strong className="fm-cap-t">{chapter.name}.</strong> {chapter.text}
                </span>
              </p>
            ))}
          </div>
        </div>
        <ol className="fm-chips" aria-label="Film chapters" style={{ '--n': FILM_CHAPTERS.length }}>
          {FILM_CHAPTERS.map((chapter, i) => (
            <li key={chapter.name}>
              <button
                type="button"
                className="fm-chip"
                aria-label={`Chapter ${i + 1}: ${chapter.name}`}
                aria-current={i === film.chapter ? 'step' : undefined}
                onClick={() => film.goTo(i)}
              >
                <span className="fm-chip-bar">
                  <span
                    className="fm-chip-fill"
                    ref={(el) => {
                      film.fills.current[i] = el;
                    }}
                  />
                </span>
                <span className="fm-chip-label">{chapter.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export default function Film() {
  return (
    <section
      id="how-pr-works"
      aria-labelledby="film-title"
      className="film-sec film-hero relative isolate overflow-hidden bg-ink"
    >
      <div className="fh-bg" aria-hidden="true">
        <span className="fh-glow" />
      </div>
      <div className="shell relative">
        <div className="fh-head">
          <div data-hero-in>
            <p className="eyebrow">PR &amp; strategic communications</p>
            <h1 id="film-title" className="display fh-title mt-3 text-white">
              <span className="sr-only">
                FORGE24. Make your brand heard, visible, trusted and remembered.
              </span>
              <span aria-hidden="true">
                Make your <br className="hidden sm:inline" />
                brand{' '}
                <span className="fh-rot">
                  {['heard.', 'visible.', 'trusted.', 'remembered.'].map((word) => (
                    <span className="accent" key={word}>
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </h1>
          </div>
          <div className="fh-side" data-hero-in style={{ '--d': '.12s' }}>
            <p className="text-[1.0625rem] leading-relaxed text-bone/75">
              Every great reputation starts with a story. See how one becomes trust, in under a minute.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/contact" arrow>
                Start your story
              </Button>
              <Button href="/services" variant="ghost">
                Our services
              </Button>
            </div>
          </div>
        </div>
        <Player />
        <p className="fm-note text-center" data-hero-in style={{ '--d': '.36s' }}>
          An illustrated story, not a real client. Media coverage always depends on each publication's own
          editorial decisions.
        </p>
      </div>
    </section>
  );
}
