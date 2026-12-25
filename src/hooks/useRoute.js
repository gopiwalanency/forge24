import { useSyncExternalStore } from 'react';

// Small page router built on the browser history, e.g. "/about". It also
// remembers how far down each visited page was, for the Back button.
const listeners = new Set();
const positions = new Map();
let entry = window.history.state?.key ?? 'first';

const notify = () => listeners.forEach((listener) => listener());
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

window.history.scrollRestoration = 'manual';
window.addEventListener('popstate', () => {
  positions.set(entry, window.scrollY);
  entry = window.history.state?.key ?? 'first';
  notify();
});

export const getPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
export const savedScroll = () => positions.get(entry) ?? 0;

export function navigate(path) {
  positions.set(entry, window.scrollY);
  entry = `${Date.now()}`;
  window.history.pushState({ key: entry }, '', path);
  notify();
}

// The current page's path. "/" is the home page.
export default function useRoute() {
  return useSyncExternalStore(subscribe, getPath);
}
