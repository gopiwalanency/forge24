import { useLayoutEffect } from 'react';
import { gsap, reducedMotion, ScrollTrigger, SplitText } from '../lib/motion.js';

// Scroll animations shared by every page. Elements opt in with an attribute:
//   data-reveal           fades and slides in
//   data-reveal-heading   slides in line by line
//   .f24-hl               a marked word: its red is drawn when it comes into view
// Everything plays once and then stays, so fast scrolling never meets an empty section.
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

    const marks = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          marks.unobserve(entry.target);
          entry.target.classList.remove('is-off');
        }),
      { rootMargin: '0px 0px -18% 0px' },
    );
    find('p:not(.f24-say) > .f24-hl').forEach((mark) => {
      mark.classList.add('is-off');
      marks.observe(mark);
    });

    let active = true;
    const context = gsap.context(() => {});

    context.add(() => {
      const items = find('[data-reveal]');
      gsap.set(find('[data-reveal-heading]'), { autoAlpha: 0 });
      gsap.set(items, { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(items, {
        start: 'top 96%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'expo.out',
            stagger: 0.06,
            overwrite: true,
          }),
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
                scrollTrigger: { trigger: heading, start: 'top 90%', once: true },
              }),
          });
        });
      });
    });

    return () => {
      active = false;
      observer.disconnect();
      marks.disconnect();
      context.revert();
    };
  }, [scopeRef]);
}
