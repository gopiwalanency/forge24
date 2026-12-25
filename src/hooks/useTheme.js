import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import themeFlash from '../lib/themeFlash.js';

const STORAGE_KEY = 'f24-theme';
const root = document.documentElement;

export default function useTheme() {
  const [light, setLight] = useState(() => root.getAttribute('data-theme') === 'light');

  useLayoutEffect(() => {
    if (light) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    root.style.colorScheme = light ? 'light' : 'dark';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', light ? '#F5F0EB' : '#080808');
  }, [light]);

  const toggle = (event) => {
    themeFlash(event, () => flushSync(() => setLight(!light)));
    try {
      localStorage.setItem(STORAGE_KEY, light ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return [light, toggle];
}
