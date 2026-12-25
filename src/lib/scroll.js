import Lenis from 'lenis';
import { introRunning } from './intro.js';
import { gsap, reducedMotion, ScrollTrigger } from './motion.js';

let lenis = null;

export function startSmoothScroll() {
  if (reducedMotion) return () => {};
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
  if (introRunning()) lenis.stop(); // the Loader starts it again
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export const pauseScroll = () => lenis?.stop();
export const resumeScroll = () => lenis?.start();

// Call after the page height changes, e.g. when another page opens.
export function refreshScroll() {
  lenis?.resize();
  ScrollTrigger.refresh();
}

export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}

// target: an element, or 0 for the top of the page.
export function scrollToTarget(target) {
  const behavior = reducedMotion ? 'auto' : 'smooth';
  if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -80 });
  else if (target === 0) window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior });
}
