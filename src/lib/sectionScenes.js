import { finePointer, gsap, liveHeight, SCENE_SCREENS, SCRUB, ScrollTrigger } from './motion.js';

// Scroll scenes that belong to one section. Each takes the section's element and
// returns its clean-up; components use them through hooks/useScene.js.

function onScreens(queries, build) {
  const media = gsap.matchMedia();
  media.add(queries, build);
  return () => media.revert();
}

// Why PR: scrolling down moves the row of photo cards sideways.
export function cardRail(rail) {
  return onScreens(SCENE_SCREENS, ({ conditions }) => {
    if (!conditions.full) return undefined;
    const section = rail.firstElementChild;
    const track = rail.querySelector('.f24-track');
    // The picture slides a little inside its frame.
    gsap.fromTo(
      track.querySelectorAll('.f24-pic'),
      { xPercent: -5 },
      {
        xPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: rail, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
      },
    );
    gsap.to(track, {
      x: () => window.innerWidth - track.scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: rail,
        start: 'top top',
        end: () => `+=${rail.offsetHeight - section.offsetHeight}`,
        scrub: SCRUB,
        invalidateOnRefresh: true,
      },
    });
    if (conditions.wide) return undefined;

    // Phones: the cards reach the visible edge of the screen, with the browser bars or without.
    let last = 0;
    const fit = () => {
      const past = -rail.getBoundingClientRect().top - (rail.offsetHeight - section.offsetHeight);
      const height = Math.round(Math.min(section.offsetHeight, liveHeight.now + Math.max(0, past)));
      if (height === last) return;
      last = height;
      track.style.height = `${height}px`;
    };
    fit();
    gsap.ticker.add(fit);
    return () => {
      gsap.ticker.remove(fit);
      track.style.height = '';
    };
  });
}

// The red "Not sure where to start?" panel opens up as it arrives.
export function planZoom(wrap) {
  return onScreens(SCENE_SCREENS, ({ conditions }) => {
    if (!conditions.full) return;
    const band = wrap.querySelector('.plan-band');
    gsap
      .timeline({
        scrollTrigger: {
          trigger: wrap,
          start: conditions.wide ? 'top 60%' : 'top 88%',
          end: conditions.wide ? 'bottom bottom' : 'top 45%',
          scrub: SCRUB,
        },
      })
      .fromTo(
        band,
        { clipPath: 'inset(16% 12% 16% 12% round 18px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'power1.out', duration: 0.55 },
        0,
      )
      .fromTo(
        band.querySelector('.shell'),
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.3 },
        0.25,
      )
      .to({}, { duration: 0.35 });
  });
}

// Industries: a red highlight wanders from name to name. Wide screens show a cloud of
// names that flies in; phones show one line that glides on and never ends.
export function wanderingNames(list) {
  const screens = { full: '(prefers-reduced-motion: no-preference)', wide: SCENE_SCREENS.wide };
  return onScreens(screens, ({ conditions }) => {
    if (!conditions.full) return undefined;
    const { wide } = conditions;
    const names = [...list.children];
    const count = names.length;
    const listeners = new AbortController();

    // Phones: a copy of the names on either side, so the line has no end.
    const copies = [];
    const copyNames = () =>
      names.map((name) => {
        const copy = name.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copies.push(copy);
        return copy;
      });
    if (!wide) {
      list.prepend(...copyNames());
      list.append(...copyNames());
    }
    const all = [...list.children];

    const glide = document.createElement('li');
    glide.className = 'f24-glide';
    glide.setAttribute('aria-hidden', 'true');
    glide.setAttribute('role', 'presentation');
    list.prepend(glide);

    let current = wide ? 0 : count;
    let clock = 0;
    let seen = false;
    let holdUntil = 0;
    let touching = false;
    let restTimer = 0;

    const move = ({ now = false, scroll = true } = {}) => {
      const name = all[current];
      all.forEach((item) => item.classList.toggle('is-lit', item === name));
      gsap.to(glide, {
        x: name.offsetLeft,
        y: name.offsetTop,
        width: name.offsetWidth,
        height: name.offsetHeight,
        duration: now ? 0 : 0.6,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
      if (wide || !scroll) return;
      const left = name.offsetLeft + name.offsetWidth / 2 - list.clientWidth / 2;
      list.scrollTo({ left, behavior: now ? 'instant' : 'smooth' });
    };
    // Back to the same name in the middle copy; the picture does not change.
    const recentre = () => {
      if (current >= count && current < 2 * count) return;
      const before = all[current].offsetLeft;
      current = (current % count) + count;
      list.scrollLeft += all[current].offsetLeft - before;
      move({ now: true, scroll: false });
    };
    const place = () => move({ now: true });
    const tick = (time, delta) => {
      if (!seen || document.hidden) return;
      clock += Math.min(delta, 100);
      if (clock <= (wide ? 2200 : 1900) || performance.now() <= holdUntil) return;
      clock = 0;
      if (!wide) recentre();
      current = (current + 1) % all.length;
      move();
    };

    if (!wide) {
      const nearest = () => {
        const middle = list.scrollLeft + list.clientWidth / 2;
        const distance = (name) => Math.abs(name.offsetLeft + name.offsetWidth / 2 - middle);
        return all.reduce((best, name, i) => (distance(name) < distance(all[best]) ? i : best), 0);
      };
      const settleIn = (wait) => {
        clearTimeout(restTimer);
        restTimer = setTimeout(() => {
          current = nearest();
          recentre();
          move();
        }, wait);
      };
      const release = () => {
        touching = false;
        holdUntil = performance.now() + 2600;
        settleIn(420);
      };
      const options = { passive: true, signal: listeners.signal };
      list.addEventListener(
        'touchstart',
        () => {
          touching = true;
          holdUntil = Infinity;
        },
        options,
      );
      list.addEventListener('touchend', release, options);
      list.addEventListener('touchcancel', release, options);
      list.addEventListener(
        'scroll',
        () => {
          if (touching) {
            const near = nearest();
            if (near === current) return;
            current = near;
            move({ scroll: false });
          } else if (holdUntil > performance.now()) settleIn(220);
        },
        options,
      );
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
      },
      { threshold: 0.6 },
    );
    observer.observe(list);
    gsap.ticker.add(tick);

    if (wide) {
      gsap.from(names, {
        x: (i) => (i % 2 ? 1 : -1) * (180 + ((i * 67) % 240)),
        y: (i) => 70 + ((i * 53) % 130),
        rotation: (i) => (i % 2 ? 1 : -1) * (6 + ((i * 5) % 12)),
        autoAlpha: 0,
        ease: 'power2.out',
        stagger: 0.05,
        scrollTrigger: { trigger: list, start: 'top 98%', end: 'top 52%', scrub: SCRUB },
      });
      gsap.from(glide, {
        autoAlpha: 0,
        ease: 'power2.out',
        scrollTrigger: { trigger: list, start: 'top 80%', end: 'top 56%', scrub: SCRUB },
      });
    } else {
      gsap.from(all, {
        x: 140,
        autoAlpha: 0,
        ease: 'power2.out',
        scrollTrigger: { trigger: list, start: 'top 98%', end: 'top 72%', scrub: SCRUB },
      });
    }
    let active = true;
    place();
    ScrollTrigger.addEventListener('refresh', place);
    document.fonts.ready.then(() => active && place());

    return () => {
      active = false;
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refresh', place);
      observer.disconnect();
      clearTimeout(restTimer);
      listeners.abort();
      gsap.killTweensOf(glide);
      [glide, ...copies].forEach((el) => el.remove());
      names.forEach((name) => name.classList.remove('is-lit'));
    };
  });
}

const DRAG_ICON =
  '<svg viewBox="0 0 46 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3L2 10l7 7M37 3l7 7-7 7M2 10h14M30 10h14"/></svg>';

// Sectors: the inside of a turning ring of cards. It drifts by itself, follows the
// scroll, and can be dragged or swiped.
export function sectorWall(wall) {
  return onScreens('(prefers-reduced-motion: no-preference)', () => {
    const view = wall.querySelector('.f24-wall-view');
    const ring = wall.querySelector('.f24-wall-ring');
    const heading = wall.querySelector('.f24-wall-t');
    const cards = [...ring.children];
    const count = cards.length;
    const STEP = 360 / count;
    const { clamp, interpolate } = gsap.utils;
    const listeners = new AbortController();
    const listen = (target, type, handler) =>
      target.addEventListener(type, handler, { signal: listeners.signal });

    let g = {};
    let angle = STEP * 1.5;
    let speed = 0;
    let seen = false;
    let overCard = false;
    let held = null;
    let hidden = [];

    const draw = () => {
      ring.style.transform = `translateZ(${g.z.toFixed(1)}px) rotateY(${angle.toFixed(3)}deg)`;
      cards.forEach((card, i) => {
        const away = Math.abs(((((i * STEP - angle) % 360) + 540) % 360) - 180);
        const hide = away > g.hideBeyond;
        if (hidden[i] === hide) return;
        hidden[i] = hide;
        card.style.visibility = hide ? 'hidden' : 'visible';
      });
    };
    const measure = () => {
      const width = wall.clientWidth;
      const wide = width >= 1024;
      const t = clamp(0, 1, (width - 390) / (1024 - 390));
      const distance = interpolate(-0.3, 1.27, t); // how far the eye is behind the ring's centre
      const perspective = width * interpolate(0.6, 0.545, t);
      const radius = width * (wide ? 0.515 : interpolate(0.82, 0.515, t));
      g = {
        width,
        z: perspective - distance * radius,
        hideBeyond: wide ? 140 : interpolate(66, 140, t),
        // Degrees turned for each pixel dragged.
        pull: (-34 * count) / 13 / (width * (wide ? 0.13 : 0.42)),
      };
      const cardWidth = radius * 2 * Math.tan(Math.PI / count) * 0.93;
      const farHeight = (perspective / ((1 + distance) * radius)) * cardWidth * 1.36;
      const nearHeight = Math.min(farHeight * (wide ? 3 : 1.55), window.innerHeight * 0.86);
      // The heading sits in the dip of the curve.
      const lap = Math.round(Math.max(0, (nearHeight - farHeight) / 2 - (wide ? 62 : 46)));
      wall.style.setProperty('--sw', `${cardWidth.toFixed(1)}px`);
      wall.style.setProperty('--vh', `${Math.round(nearHeight + (wide ? 24 : 16))}px`);
      wall.style.setProperty('--lap', `${-lap}px`);
      view.style.perspective = `${perspective}px`;
      cards.forEach((card, i) => {
        card.style.transform = `rotateY(${-i * STEP}deg) translateZ(${-radius}px)`;
      });
      hidden = [];
      draw();
    };

    const tick = (time, delta) => {
      if (!seen || document.hidden) return;
      if (held) {
        draw();
        return;
      }
      const seconds = Math.min(delta, 50) / 1000;
      const wanted = overCard ? 0 : 5.5;
      speed += (wanted - speed) * (1 - Math.exp(-seconds * (Math.abs(speed) > 20 ? 2.2 : 3.5)));
      if (Math.abs(speed) <= 0.02) return;
      angle += speed * seconds;
      draw();
    };

    listen(view, 'pointerdown', (event) => {
      if (event.button) return;
      const mouse = event.pointerType === 'mouse';
      held = { x: event.clientX, lastX: event.clientX, angle, time: performance.now(), dragging: mouse };
      speed = 0;
      if (!mouse) return;
      view.setPointerCapture(event.pointerId);
      view.classList.add('is-held');
    });
    listen(window, 'pointermove', (event) => {
      if (!held) return;
      const moved = event.clientX - held.x;
      if (!held.dragging && Math.abs(moved) < 8) return;
      held.dragging = true;
      const now = performance.now();
      const seconds = Math.max(0.008, (now - held.time) / 1000);
      angle = held.angle + moved * g.pull;
      speed = 0.7 * speed + (0.3 * (event.clientX - held.lastX) * g.pull) / seconds;
      held.lastX = event.clientX;
      held.time = now;
    });
    const release = () => {
      if (!held) return;
      speed = performance.now() - held.time > 90 ? 0 : clamp(-160, 160, speed);
      held = null;
      view.classList.remove('is-held');
    };
    listen(window, 'pointerup', release);
    listen(window, 'pointercancel', release);

    // A round badge takes the place of the cursor ring over the cards.
    let badge = null;
    if (finePointer) {
      badge = document.createElement('span');
      badge.className = 'f24-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = DRAG_ICON;
      wall.append(badge);
      gsap.set(badge, { scale: 0.3 });
      const moveX = gsap.quickTo(badge, 'x', { duration: 0.35, ease: 'power3.out' });
      const moveY = gsap.quickTo(badge, 'y', { duration: 0.35, ease: 'power3.out' });
      const showBadge = (show) => {
        if (show === overCard) return;
        overCard = show;
        gsap.to(badge, {
          autoAlpha: show ? 1 : 0,
          scale: show ? 1 : 0.3,
          duration: 0.3,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      };
      const cursorRing = document.querySelector('.cursor-ring');
      listen(view, 'pointermove', (event) => {
        const box = wall.getBoundingClientRect();
        moveX(event.clientX - box.left);
        moveY(event.clientY - box.top);
        showBadge(Boolean(held || event.target.closest?.('.sector')));
      });
      listen(view, 'pointerleave', () => {
        if (!held) showBadge(false);
      });
      listen(view, 'mouseenter', () => cursorRing?.classList.add('f24-quiet'));
      listen(view, 'mouseleave', () => cursorRing?.classList.remove('f24-quiet'));
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
      },
      { rootMargin: '80px 0px' },
    );
    observer.observe(view);

    // Entrance: the wall rises, and the scroll keeps nudging it round.
    let lastProgress = 0;
    ScrollTrigger.create({
      trigger: wall,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: ({ progress }) => {
        if (!held) angle += (progress - lastProgress) * (g.width < 1024 ? 35 : 70);
        lastProgress = progress;
      },
    });
    gsap.from(view, {
      y: 170,
      ease: 'power2.out',
      scrollTrigger: { trigger: wall, start: 'top 92%', end: 'top 38%', scrub: SCRUB },
    });
    gsap.from(heading, {
      y: 50,
      autoAlpha: 0,
      ease: 'power2.out',
      scrollTrigger: { trigger: wall, start: 'top 90%', end: 'top 60%', scrub: SCRUB },
    });
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refreshInit', measure);
      observer.disconnect();
      listeners.abort();
      badge?.remove();
      document.querySelector('.cursor-ring')?.classList.remove('f24-quiet');
      [ring, view, wall].forEach((el) => el.removeAttribute('style'));
      cards.forEach((card) => {
        card.style.transform = '';
        card.style.visibility = '';
      });
    };
  });
}
