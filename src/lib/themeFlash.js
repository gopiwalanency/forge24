import { reducedMotion } from './motion.js';

const RING_SIZE = 200;
const root = document.documentElement;
let latest = null;

// Runs change() so light bursts out in a circle from the click, and dark closes back into it.
// The animation itself is in styles.css, under "Theme switch".
export default function themeFlash(event, change) {
  if (reducedMotion || !document.startViewTransition) {
    change();
    return;
  }

  // A keyboard press has no position, so it starts from the middle of the button.
  const box = event.currentTarget.getBoundingClientRect();
  const byKeyboard = event.detail === 0;
  const x = byKeyboard ? box.left + box.width / 2 : event.clientX;
  const y = byKeyboard ? box.top + box.height / 2 : event.clientY;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.style.setProperty('--flash-x', `${x}px`);
  root.style.setProperty('--flash-y', `${y}px`);
  root.style.setProperty('--flash-r', `${radius}px`);
  root.style.setProperty('--flash-scale', radius / (RING_SIZE / 2));
  root.classList.add('theme-flash');

  document.querySelector('.theme-flash-ring')?.remove();
  const ring = document.createElement('div');
  ring.className = 'theme-flash-ring';
  ring.setAttribute('aria-hidden', 'true');

  const transition = document.startViewTransition(() => {
    change();
    document.body.append(ring);
  });
  latest = transition;

  // "ready" is refused when a second click interrupts the first; that is fine.
  transition.ready.catch(() => {});
  const cleanUp = () => {
    ring.remove();
    if (latest === transition) root.classList.remove('theme-flash');
  };
  transition.finished.then(cleanUp, cleanUp);
}
