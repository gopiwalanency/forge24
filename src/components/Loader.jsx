import { useLayoutEffect, useRef, useState } from 'react';
import { LOGO_GLYPHS } from '../data/logoGlyphs.js';
import { finishIntro, introRunning } from '../lib/intro.js';
import { gsap } from '../lib/motion.js';
import { pauseScroll, resumeScroll } from '../lib/scroll.js';

// Opening animation: the logo builds in the centre, then flies to its place in the header.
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
    let frame = 0;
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

    const context = gsap.context(() => {});
    const flyToHeader = () =>
      context.add(() => {
        const to = target.getBoundingClientRect();
        const from = mark.getBoundingClientRect();
        if (!to.width) {
          gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: finish });
          return;
        }
        gsap.set(mark, { transformOrigin: '0 0' });
        const scale = to.width / from.width;
        const y = to.top + (to.height - from.height * scale) / 2 - from.top;
        gsap
          .timeline({ onComplete: finish })
          .to(mark, { x: to.left - from.left, y, scale, duration: 1.1, ease: 'expo.inOut', force3D: true }, 0)
          .to(background, { autoAlpha: 0, duration: 0.75, ease: 'power2.inOut' }, 0.45);
      });

    context.add(() => {
      gsap
        .timeline()
        .set(el, { autoAlpha: 1 })
        .fromTo(mark, { scale: 0.94 }, { scale: 1, duration: 2, ease: 'power2.out' }, 0)
        .fromTo(
          '[data-glyph="base"]',
          { yPercent: 105, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07, ease: 'expo.out' },
          0.1,
        )
        .fromTo(
          '[data-glyph="accent"]',
          { yPercent: -105, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08, ease: 'back.out(1.5)' },
          0.6,
        )
        .add(flyToHeader, 2.1);
    });

    return () => {
      cancelAnimationFrame(frame);
      context.revert();
      resumeScroll();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={ref} className="loader fixed inset-0 z-[200] grid place-items-center" aria-hidden="true">
      <div data-loader-bg className="absolute inset-0 bg-ink" />
      <div data-loader-mark className="relative w-[min(72vw,30rem)] text-white">
        <svg
          viewBox="0 0 1514 254"
          className="w-full overflow-visible"
          role="img"
          aria-label="FORGE24"
          focusable="false"
        >
          <defs>
            <clipPath id="logo-clip">
              <rect x="0" y="0" width="1514" height="254" />
            </clipPath>
          </defs>
          <g clipPath="url(#logo-clip)">
            {LOGO_GLYPHS.map((glyph) => (
              <path
                key={glyph.d}
                data-glyph={glyph.kind}
                d={glyph.d}
                fill={glyph.kind === 'accent' ? '#ED1734' : 'currentColor'}
                fillRule="evenodd"
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
