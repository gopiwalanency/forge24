import { useEffect, useRef } from 'react';
import { finePointer, gsap, reducedMotion } from '../lib/motion.js';

// Pulls its content gently towards the mouse.
export default function Magnetic({ className = 'magnetic inline-block will-change-transform', children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion || !finePointer) return undefined;
    const el = ref.current;
    const options = { duration: 0.6, ease: 'elastic.out(1, 0.4)' };
    const moveX = gsap.quickTo(el, 'x', options);
    const moveY = gsap.quickTo(el, 'y', options);
    const onMove = (event) => {
      const box = el.getBoundingClientRect();
      moveX((event.clientX - (box.left + box.width / 2)) * 0.28);
      moveY((event.clientY - (box.top + box.height / 2)) * 0.28);
    };
    const onLeave = () => {
      moveX(0);
      moveY(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
