import { useEffect, useRef } from 'react';
import { finePointer, gsap, reducedMotion } from '../lib/motion.js';

const INTERACTIVE = 'a, button, select, label, [data-cursor]';

export default function CursorRing() {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion || !finePointer) return undefined;
    const ring = ref.current;
    const moveX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const moveY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
    const onMove = (event) => {
      ring.style.opacity = '1';
      moveX(event.clientX);
      moveY(event.clientY);
      ring.dataset.active = String(Boolean(event.target.closest?.(INTERACTIVE)));
    };
    const onLeave = () => {
      ring.style.opacity = '0';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(ring);
    };
  }, []);

  return <div ref={ref} className="cursor-ring hidden md:block" aria-hidden="true" />;
}
