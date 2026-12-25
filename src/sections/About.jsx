import { useLayoutEffect, useRef } from 'react';
import CardGrid from '../components/CardGrid.jsx';
import Section from '../components/Section.jsx';
import { PRINCIPLES } from '../data/content.js';
import { gsap, reducedMotion } from '../lib/motion.js';

const STATEMENT = ['Publicity', 'is', 'an', 'event.', 'Reputation', 'is', 'an', 'asset.'];

// The headline lights up word by word as it scrolls through the screen.
function Headline({ as: Title = 'h2' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 55%', scrub: true },
        },
      );
    }, ref);
    return () => context.revert();
  }, []);

  return (
    <div ref={ref} className="mt-6 text-center">
      <Title
        id="about-title"
        className="editorial text-[clamp(2.3rem,5.2vw,4.9rem)] leading-[1.05] text-white"
      >
        {STATEMENT.map((word, i) => (
          <span key={i}>
            <span data-word className="inline-block">
              {word}
            </span>
            {word === 'event.' ? <br /> : ' '}
          </span>
        ))}
      </Title>
    </div>
  );
}

export default function About({ titleAs }) {
  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="text-center" data-reveal>
          <p className="eyebrow">What we stand for</p>
        </div>
        <Headline as={titleAs} />
        <p
          className="mx-auto mt-6 max-w-2xl text-center text-[1.0625rem] leading-relaxed text-bone/70"
          data-reveal
        >
          Anyone can get talked about for a day. We help you get remembered for the right reasons. FORGE24 is
          a communications partner for people and businesses whose reputation matters. We work your story the
          way a blacksmith works metal: with heat, pressure and patience, until it holds.
        </p>
        <CardGrid items={PRINCIPLES} columns={3} />
      </div>
    </Section>
  );
}
