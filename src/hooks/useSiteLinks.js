import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { scrollToTarget } from '../lib/scroll.js';
import { getPath, navigate } from './useRoute.js';

// Handles every internal link: "/about" opens a page without a full reload, and
// "#section" scrolls smoothly within the current page.
export default function useSiteLinks() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="/"], a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const href = link.getAttribute('href');

      if (href.startsWith('/') && href !== getPath()) {
        flushSync(() => navigate(href));
        // Keyboard and screen reader users continue from the top of the new page.
        document.getElementById('main').focus({ preventScroll: true });
        return;
      }

      // Wait a frame so a closing menu has released the page scroll.
      requestAnimationFrame(() => {
        if (href.startsWith('/') || href === '#main') {
          scrollToTarget(0);
          document.getElementById('main').focus({ preventScroll: true });
          return;
        }
        const target = document.getElementById(href.slice(1));
        if (target) scrollToTarget(target);
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
