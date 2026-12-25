import { useLayoutEffect, useSyncExternalStore } from 'react';
import { PAGES, SERVICES } from '../data/content.js';

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const getHash = () => window.location.hash.slice(1) || 'home';

// Maps the URL hash to a page. Service slugs open the service detail page and
// anything unknown falls back to home.
export default function useHashRoute() {
  const hash = useSyncExternalStore(subscribe, getHash);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash]);

  const service = SERVICES.find((s) => s.slug === hash) ?? null;
  if (service) return { page: 'service', service };
  return { page: PAGES.includes(hash) ? hash : 'home', service: null };
}
