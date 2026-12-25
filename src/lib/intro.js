// Lets other animations wait until the opening logo has finished.
const waiting = new Set();

export const introRunning = () => document.documentElement.classList.contains('intro-on');

export function finishIntro() {
  const { classList } = document.documentElement;
  classList.remove('intro-on');
  classList.add('hero-in');
  waiting.forEach((callback) => callback());
  waiting.clear();
}

export function onIntroDone(callback) {
  waiting.add(callback);
  return () => waiting.delete(callback);
}
