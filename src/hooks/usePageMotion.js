import { useLayoutEffect } from 'react';
import { gsap, reducedMotion, ScrollTrigger, SplitText } from '../lib/motion.js';

// Scroll animations shared by every page. Elements opt in with an attribute:
//   data-reveal           fades and slides in
//   data-reveal-heading   slides in line by line
// Illustrations (.scn) only play while they are on screen.
export default function usePageMotion(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    const find = (selector) => [...scope.querySelectorAll(selector)];

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)),
      { rootMargin: '80px 0px' },
    );
    find('.scn').forEach((scene) => observer.observe(scene));
    if (reducedMotion) return () => observer.disconnect();

    let active = true;
    const context = gsap.context(() => {});

    context.add(() => {
      const items = find('[data-reveal]');
      const show = (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true });
      const hide = (y) => (batch) => gsap.to(batch, { autoAlpha: 0, y, duration: 0.4, overwrite: true });
      gsap.set(find('[data-reveal-heading]'), { autoAlpha: 0 });
      gsap.set(items, { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        end: 'bottom top',
        onEnter: show,
        onEnterBack: show,
        onLeave: hide(-32),
        onLeaveBack: hide(32),
      });
    });

    // Lines can only be measured once the fonts have loaded.
    document.fonts.ready.then(() => {
      if (!active) return;
      context.add(() => {
        find('[data-reveal-heading]').forEach((heading) => {
          gsap.set(heading, { autoAlpha: 1 });
          SplitText.create(heading, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 105,
                duration: 1.1,
                ease: 'expo.out',
                stagger: 0.09,
                scrollTrigger: {
                  trigger: heading,
                  start: 'top 90%',
                  end: 'bottom top',
                  toggleActions: 'play reverse play reverse',
                },
              }),
          });
        });
      });
    });

    return () => {
      active = false;
      observer.disconnect();
      context.revert();
    };
  }, [scopeRef]);
}
