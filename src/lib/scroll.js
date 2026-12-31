import Lenis from 'lenis';
import { introRunning } from './intro.js';
import { gsap, reducedMotion, ScrollTrigger } from './motion.js';

let lenis = null;
const jumpListeners = new Set();

// Measures real frames. On a slow device "f24-lite" makes the film draw less (see filmTimeline.js).
function watchSpeed() {
  let frames = 0;
  let slowFrames = 0;
  const watch = (time, delta) => {
    if (document.hidden || delta > 250 || introRunning()) return;
    frames++;
    if (delta > 24) slowFrames++;
    if (frames < 60) return;
    if (slowFrames > 24) {
      document.documentElement.classList.add('f24-lite');
      gsap.ticker.remove(watch);
    }
    frames = slowFrames = 0;
  };
  gsap.ticker.add(watch);
  return () => gsap.ticker.remove(watch);
}

export function startSmoothScroll() {
  if (reducedMotion) return () => {};
  lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1 });
  if (introRunning()) lenis.stop(); // the Loader starts it again
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const stopWatching = watchSpeed();
  return () => {
    stopWatching();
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
  ScrollTrigger.update();
  jumpListeners.forEach((listener) => listener());
}

// Runs the callback after every jumpTo(). Returns a function that stops it.
export function onJump(callback) {
  jumpListeners.add(callback);
  return () => jumpListeners.delete(callback);
}

// target: an element, or 0 for the top of the page.
export function scrollToTarget(target) {
  const behavior = reducedMotion ? 'auto' : 'smooth';
  if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -80 });
  else if (target === 0) window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior });
}
