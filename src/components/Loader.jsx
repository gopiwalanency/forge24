import { useEffect, useState } from 'react';
import { LOGO_GLYPHS } from '../data/logoGlyphs.js';

const BASE = LOGO_GLYPHS.filter((g) => g.kind === 'base');
const ACCENT = LOGO_GLYPHS.filter((g) => g.kind === 'accent');

function Glyph({ glyph, delay }) {
  return (
    <path
      data-glyph={glyph.kind}
      d={glyph.d}
      fill={glyph.kind === 'accent' ? '#ED1734' : 'currentColor'}
      fillRule="evenodd"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="loader" aria-hidden="true">
      <div className="ld-mark">
        <svg viewBox="0 0 1514 254" className="ld-svg" role="img" aria-label="FORGE24" focusable="false">
          <defs>
            <clipPath id="ld-clip">
              <rect x="0" y="0" width="1514" height="254" />
            </clipPath>
          </defs>
          <g clipPath="url(#ld-clip)">
            {BASE.map((glyph, i) => (
              <Glyph key={glyph.d} glyph={glyph} delay={0.1 + i * 0.055} />
            ))}
            {ACCENT.map((glyph, i) => (
              <Glyph key={glyph.d} glyph={glyph} delay={0.4 + i * 0.05} />
            ))}
          </g>
        </svg>
        <div className="ld-track">
          <div className="ld-bar" />
        </div>
      </div>
      <div className="ld-seam" />
    </div>
  );
}
