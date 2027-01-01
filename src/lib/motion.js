import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 1 });

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(pointer: fine)').matches;

// Screens that get the scroll scenes. The same rule is used in styles.css.
export const SCENE_SCREENS = {
  full: '(prefers-reduced-motion: no-preference) and (min-height: 500px)',
  wide: '(min-width: 1024px)',
  // Swiping covers far more distance than a mouse wheel, so these screens get longer, slower scenes.
  touch: '(max-width: 1023.98px), (pointer: coarse)',
};

// Mouse wheels are already smoothed by Lenis; touch gets a light smoothing here.
export const SCRUB = finePointer ? true : 0.25;

// The height of the screen that is really visible. It glides when a phone's
// browser bars slide in or out. "now" follows "target".
export const liveHeight = { now: window.innerHeight, target: window.innerHeight };
const readHeight = () => {
  liveHeight.target = window.innerHeight;
};
window.addEventListener('resize', readHeight);
window.visualViewport?.addEventListener('resize', readHeight);
gsap.ticker.add((time, delta) => {
  const gap = liveHeight.target - liveHeight.now;
  if (!gap) return;
  liveHeight.now =
    Math.abs(gap) < 0.4
      ? liveHeight.target
      : liveHeight.now + gap * (1 - Math.exp(-Math.min(delta, 50) / 90));
});

export { gsap, ScrollTrigger, SplitText };
