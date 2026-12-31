import { useLayoutEffect, useRef, useState } from 'react';
import { LOGO_GLYPHS } from '../data/logoGlyphs.js';
import { finishIntro, introRunning } from '../lib/intro.js';
import { pauseScroll, resumeScroll } from '../lib/scroll.js';

const HURRY = ['pointerdown', 'wheel', 'keydown', 'touchmove'];

// Opening animation: the logo builds in the centre (CSS, ".f24-gl"), then the curtain
// closes upwards and the logo lands in the header. A click, key or scroll skips the wait.
export default function Loader() {
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    if (!introRunning()) {
      finishIntro();
      setDone(true);
      return undefined;
    }
    const el = ref.current;
    const mark = el.querySelector('[data-loader-mark]');
    const background = el.querySelector('[data-loader-bg]');
    const target = document.querySelector('.site-header .logo-link');
    const listeners = new AbortController();
    const moves = [];
    let frame = 0;
    let hurried = false;
    pauseScroll();
    window.scrollTo(0, 0);

    const finish = () => {
      // Swap to the real header logo in the same frame, with no fade gap.
      target.style.transition = 'none';
      finishIntro();
      resumeScroll();
      frame = requestAnimationFrame(() => {
        setDone(true);
        frame = requestAnimationFrame(() => {
          target.style.transition = '';
        });
      });
    };

    const leave = () => {
      listeners.abort();
      // The light and dark logos are both in the page; one of them is shown.
      const logo = [...target.children].find((image) => image.offsetWidth);
      if (!logo) {
        finish();
        return;
      }
      const to = logo.getBoundingClientRect();
      const from = mark.getBoundingClientRect();
      const timing = { duration: 950, easing: 'cubic-bezier(.76,0,.2,1)', fill: 'both' };
      mark.style.overflow = 'visible';
      const fly = mark.animate(
        [
          { transform: 'none' },
          {
            transform: `translate3d(${to.left - from.left}px,${to.top - from.top}px,0) scale(${to.width / from.width},${to.height / from.height})`,
          },
        ],
        timing,
      );
      const curtain = background.animate(
        [{ clipPath: 'inset(0px)' }, { clipPath: `inset(0px 0px ${el.clientHeight}px 0px)` }],
        timing,
      );
      moves.push(fly, curtain);
      // The hero rises to meet the closing curtain. "translate" leaves "transform" to the scroll scene.
      document.querySelectorAll('.film-hero :is(.eyebrow, h1, .fh-side, .fh-film)').forEach((part, i) =>
        part.animate(
          [
            { opacity: 0, translate: '0 44px' },
            { opacity: 1, translate: '0 0' },
          ],
          {
            duration: 900,
            delay: 330 + i * 90,
            easing: 'cubic-bezier(.16,1,.3,1)',
            fill: 'backwards',
          },
        ),
      );
      fly.onfinish = finish;
    };

    // Leave once the letters stand and the page runs smoothly, or after 2.6 seconds.
    const began = performance.now();
    let last = began;
    let smoothFrames = 0;
    const wait = (now) => {
      smoothFrames = now - last < 34 ? smoothFrames + 1 : 0;
      last = now;
      const passed = now - began;
      const standing = mark.getAnimations({ subtree: true }).every((a) => a.playState === 'finished');
      if (passed > 2600 || (smoothFrames >= 4 && (hurried || (standing && passed > 1250)))) leave();
      else frame = requestAnimationFrame(wait);
    };
    HURRY.forEach((type) =>
      window.addEventListener(
        type,
        () => {
          hurried = true;
        },
        { passive: true, once: true, signal: listeners.signal },
      ),
    );
    frame = requestAnimationFrame(wait);

    return () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      moves.forEach((move) => move.cancel());
      resumeScroll();
    };
  }, []);

  if (done) return null;

  const base = LOGO_GLYPHS.filter((glyph) => glyph.kind === 'base');
  return (
    <div ref={ref} className="loader fixed inset-0 z-[200]" aria-hidden="true">
      <div data-loader-bg className="absolute inset-0 bg-ink" />
      <div
        data-loader-mark
        className="absolute left-1/2 top-1/2 w-[min(72vw,30rem)] -translate-x-1/2 -translate-y-1/2 text-white"
      >
        {LOGO_GLYPHS.map((glyph, i) => {
          const accent = glyph.kind === 'accent';
          return (
            <span
              key={glyph.d}
              className={`f24-gl${accent ? ' f24-gl-b' : ''}`}
              style={{ '--i': accent ? i - base.length : i }}
            >
              <svg viewBox="0 0 1514 254" focusable="false">
                <path
                  data-glyph={glyph.kind}
                  d={glyph.d}
                  fill={accent ? '#ED1734' : 'currentColor'}
                  fillRule="evenodd"
                />
              </svg>
            </span>
          );
        })}
      </div>
    </div>
  );
}
