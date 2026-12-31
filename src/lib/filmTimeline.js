import { gsap } from './motion.js';

// Builds the hero film: Maya's walk through the eight chapters. Returns the
// paused timeline, each chapter's start time and the total length in seconds.
export function buildFilm(svg, chapters, onUpdate) {
  const durs = chapters.map((chapter) => chapter.seconds);
  const starts = durs.map((_, i) => durs.slice(0, i).reduce((sum, d) => sum + d, 0));
  const total = durs.reduce((sum, d) => sum + d, 0);
  const N = chapters.length;
  const $$ = (selector) => [...svg.querySelectorAll(selector)];

  const q = function (sel) {
    return svg.querySelector(sel);
  };
  const sets = $$('.fm-set'),
    charIn = q('.fm-char'),
    body = q('.fm-body');
  const legL = q('.fm-legL'),
    legR = q('.fm-legR'),
    armL = q('.fm-armL'),
    armR = q('.fm-armR'),
    foreL = q('.fm-foreL'),
    foreR = q('.fm-foreR');
  const head = q('.fm-head'),
    hairB = q('.fm-hairB'),
    eyes = q('.fm-eyes'),
    browL = q('.fm-browL'),
    browR = q('.fm-browR');
  const mouths = { worry: q('.fm-m-worry'), smile: q('.fm-m-smile'), grin: q('.fm-m-grin') };
  const phone = q('.fm-phone'),
    phEmpty = q('.fm-ph-empty'),
    phFull = q('.fm-ph-full');
  const bubble = q('.fm-bubble'),
    bq = q('.fm-bubble-q'),
    bi = q('.fm-bubble-idea'),
    card = q('.fm-card'),
    meter = q('.fm-meter-fill');
  const results = $$('.fm-res'),
    glows = $$('.fm-glow'),
    words = $$('.fm-word'),
    confetti = $$('.fm-conf');
  const spot = q('.fm-spot'),
    pool = q('.fm-pool'),
    floor = q('.fm-floor'),
    cam = q('.fm-cam');
  const REST = { armL: 6, armR: -6 };
  gsap.set([legL, legR, armL, armR, foreL, foreR, head, hairB, browL, browR], { svgOrigin: '0 0' });
  gsap.set(armL, { rotation: REST.armL });
  gsap.set(armR, { rotation: REST.armR });
  gsap.set(eyes, { transformOrigin: '50% 50%' });
  gsap.set(meter, { transformOrigin: '0% 50%', scaleX: 0.03 });
  gsap.set(sets.slice(1), { autoAlpha: 0 });
  gsap.set(results, { autoAlpha: 0 });
  gsap.set(words, { autoAlpha: 0 });
  gsap.set(confetti, { autoAlpha: 0, x: 330, y: 320 });

  const tl = gsap.timeline({ id: 'film', paused: true, repeat: -1, onUpdate: () => onUpdate(tl.time()) });
  // On slow devices, draw about 30 frames a second instead of all of them.
  const render = tl.render;
  let lastDrawn = 0;
  tl.render = (time, quiet, force) => {
    const now = performance.now();
    const skip =
      !force &&
      !quiet &&
      !tl.paused() &&
      document.documentElement.classList.contains('f24-lite') &&
      now - lastDrawn < 30 &&
      Math.abs(time - tl.totalTime()) < 0.2;
    if (skip) return tl;
    lastDrawn = now;
    return render.call(tl, time, quiet, force);
  };
  function rot(el, r, d, t, ease) {
    tl.to(el, { rotation: r, svgOrigin: '0 0', duration: d, ease: ease || 'power2.inOut' }, t);
  }
  function pose(t, d, p) {
    // p: { armL, foreL, armR, foreR, head }
    if ('armL' in p) rot(armL, p.armL, d, t);
    if ('foreL' in p) rot(foreL, p.foreL, d, t);
    if ('armR' in p) rot(armR, p.armR, d, t);
    if ('foreR' in p) rot(foreR, p.foreR, d, t);
    if ('head' in p) rot(head, p.head, d, t);
  }
  function rest(t) {
    pose(t, 0.5, { armL: REST.armL, foreL: 0, armR: REST.armR, foreR: 0, head: 0 });
    tl.to(body, { y: 0, duration: 0.4 }, t);
  }
  function face(t, kind) {
    Object.keys(mouths).forEach(function (k) {
      tl.set(mouths[k], { autoAlpha: k === kind ? 1 : 0 }, t);
    });
    const b = kind === 'worry' ? 16 : 0;
    tl.to(browL, { rotation: -b, svgOrigin: '0 0', y: kind === 'grin' ? -4 : 0, duration: 0.25 }, t).to(
      browR,
      { rotation: b, svgOrigin: '0 0', y: kind === 'grin' ? -4 : 0, duration: 0.25 },
      t,
    );
  }
  function walk(t, dur, slideFloor) {
    const s = 0.32,
      n = Math.max(2, Math.round(dur / s));
    const sw = function (el, a, b) {
      tl.fromTo(
        el,
        { rotation: a },
        {
          rotation: b,
          svgOrigin: '0 0',
          duration: s,
          ease: 'sine.inOut',
          repeat: n - 1,
          yoyo: true,
          immediateRender: false,
        },
        t,
      );
    };
    sw(legL, -14, 14);
    sw(legR, 14, -14);
    sw(armL, REST.armL + 14, REST.armL - 14);
    sw(armR, REST.armR - 14, REST.armR + 14);
    tl.fromTo(
      body,
      { y: 0 },
      { y: -8, duration: s / 2, ease: 'sine.inOut', repeat: n * 2 - 1, yoyo: true, immediateRender: false },
      t,
    )
      .to([legL, legR], { rotation: 0, svgOrigin: '0 0', duration: 0.25, ease: 'power2.out' }, t + n * s)
      .to(armL, { rotation: REST.armL, svgOrigin: '0 0', duration: 0.25 }, t + n * s)
      .to(armR, { rotation: REST.armR, svgOrigin: '0 0', duration: 0.25 }, t + n * s)
      .to(body, { y: 0, duration: 0.2 }, t + n * s);
    if (slideFloor)
      tl.fromTo(floor, { x: 0 }, { x: -360, duration: n * s, ease: 'none', immediateRender: false }, t);
  }
  function phoneUp(t, full) {
    tl.set(phEmpty, { autoAlpha: full ? 0 : 1 }, t).set(phFull, { autoAlpha: full ? 1 : 0 }, t);
    pose(t, 0.45, { armR: 10, foreR: 140, head: 8 });
    tl.to(phone, { autoAlpha: 1, duration: 0.15 }, t + 0.2);
  }
  function phoneDown(t) {
    tl.to(phone, { autoAlpha: 0, duration: 0.15 }, t);
  }
  const G = {
    present: function (t) {
      pose(t, 0.45, { armR: -55, foreR: -55, head: -4 });
      tl.to(
        foreR,
        { rotation: -35, svgOrigin: '0 0', duration: 0.3, ease: 'sine.inOut', repeat: 3, yoyo: true },
        t + 0.5,
      );
      rest(t + 1.9);
    },
    point: function (t) {
      pose(t, 0.4, { armR: -100, foreR: -12, head: 5 });
      rest(t + 1.9);
    },
    wave: function (t) {
      pose(t, 0.35, { armR: -150, foreR: -20 });
      tl.to(
        foreR,
        { rotation: 18, svgOrigin: '0 0', duration: 0.22, ease: 'sine.inOut', repeat: 5, yoyo: true },
        t + 0.35,
      );
      rest(t + 1.9);
    },
    proud: function (t) {
      pose(t, 0.45, { armL: 30, foreL: -83, armR: -30, foreR: 83 });
      tl.to(
        head,
        { rotation: 6, svgOrigin: '0 0', duration: 0.25, ease: 'sine.inOut', repeat: 3, yoyo: true },
        t + 0.5,
      );
      rest(t + 2.0);
    },
    nod: function (t) {
      tl.to(
        head,
        { rotation: 7, svgOrigin: '0 0', duration: 0.25, ease: 'sine.inOut', repeat: 5, yoyo: true },
        t,
      );
      pose(t + 0.2, 0.4, { armR: -100, foreR: -12 });
      rest(t + 1.9);
    },
    pump: function (t) {
      pose(t, 0.3, { armR: -150, foreR: -35 });
      tl.to(body, { y: -30, duration: 0.22, ease: 'power2.out', repeat: 1, yoyo: true }, t + 0.2);
      tl.to(armR, { rotation: -165, svgOrigin: '0 0', duration: 0.2, repeat: 3, yoyo: true }, t + 0.3);
      rest(t + 1.9);
    },
  };
  const moves = [null, 'present', 'point', 'wave', 'proud', 'nod', 'pump', null];
  const faces = ['smile', 'smile', 'smile', 'grin', 'grin', 'smile', 'grin', 'smile'];
  const targetX = 1050,
    targetY = 456,
    handX = 420,
    handY = 600;

  // Slow push-in over the whole film, and hair that never quite stops moving.
  tl.fromTo(cam, { scale: 1 }, { scale: 1.045, svgOrigin: '800 520', duration: total, ease: 'none' }, 0);
  tl.fromTo(
    hairB,
    { rotation: -1.6 },
    {
      rotation: 1.6,
      svgOrigin: '0 0',
      duration: 1.6,
      ease: 'sine.inOut',
      repeat: Math.floor(total / 1.6) - 1,
      yoyo: true,
    },
    0,
  );

  for (let i = 0; i < N; i++) {
    const t0 = starts[i];
    // Lighting and the chapter word.
    if (i > 0)
      tl.to(glows[i - 1], { opacity: 0, duration: 1.2 }, t0).to(
        words[i - 1],
        { autoAlpha: 0, y: -40, duration: 0.6, ease: 'power2.in' },
        t0,
      );
    tl.fromTo(glows[i], { opacity: 0 }, { opacity: 1, duration: 1.2, immediateRender: false }, t0).fromTo(
      words[i],
      { autoAlpha: 0, y: 60 },
      { autoAlpha: 1, y: 0, duration: 1.4, ease: 'expo.out', immediateRender: false },
      t0 + 0.5,
    );
    face(t0, faces[i]);
    if (i === 0) {
      tl.fromTo(charIn, { x: -560 }, { x: 0, duration: 2.2, ease: 'power1.out' }, 0);
      walk(0, 2.2, false);
      tl.fromTo(
        sets[0],
        { autoAlpha: 0, x: 80 },
        { autoAlpha: 1, x: 0, duration: 1.2, ease: 'expo.out' },
        0.7,
      );
      tl.set(bq, { autoAlpha: 1 }, 0).set(bi, { autoAlpha: 0 }, 0).set(phone, { autoAlpha: 0 }, 0);
      tl.set(confetti, { autoAlpha: 0 }, 0).set(results, { autoAlpha: 0 }, 0);
      // She checks her phone: nothing. Worry, a shrug.
      phoneUp(2.4, false);
      face(3.2, 'worry');
      tl.fromTo(
        bubble,
        { autoAlpha: 0, scale: 0.5, transformOrigin: '20% 100%' },
        { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2.2)' },
        3.3,
      );
      phoneDown(4.3);
      pose(4.3, 0.4, { armL: 25, foreL: 110, armR: -25, foreR: -110, head: -4 });
      tl.to(body, { y: -6, duration: 0.3, ease: 'power2.out' }, 4.35);
      rest(5.3);
      tl.to(bubble, { autoAlpha: 0, duration: 0.3 }, 5.4);
    } else {
      tl.to(sets[i - 1], { autoAlpha: 0, x: -160, duration: 0.7, ease: 'power2.in' }, t0).fromTo(
        sets[i],
        { autoAlpha: 0, x: 220 },
        { autoAlpha: 1, x: 0, duration: 1.1, ease: 'expo.out', immediateRender: false },
        t0 + 0.45,
      );
      walk(t0, 1.2, true);
      if (i < N - 1) {
        tl.fromTo(
          card,
          { x: handX, y: handY, scale: 0.5, rotation: -10, autoAlpha: 0 },
          { autoAlpha: 1, scale: 1, duration: 0.25, immediateRender: false },
          t0 + 1.0,
        )
          .to(card, { x: targetX, rotation: 350, scale: 0.35, duration: 1, ease: 'power1.inOut' }, t0 + 1.25)
          .to(card, { y: 300, duration: 0.5, ease: 'power2.out' }, t0 + 1.25)
          .to(card, { y: targetY, duration: 0.5, ease: 'power2.in' }, t0 + 1.75)
          .to(card, { autoAlpha: 0, duration: 0.2 }, t0 + 2.2);
        G[moves[i]](t0 + 2.2);
      }
      if (i === 1) {
        tl.set(bq, { autoAlpha: 0 }, t0)
          .set(bi, { autoAlpha: 1 }, t0)
          .fromTo(
            bubble,
            { autoAlpha: 0, scale: 0.5 },
            { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)', immediateRender: false },
            t0 + 0.2,
          )
          .to(bubble, { autoAlpha: 0, duration: 0.3 }, t0 + 1.6);
      }
      if (i === N - 1) {
        // The same search, now full. She checks, grins and celebrates.
        tl.fromTo(
          results,
          { autoAlpha: 0, x: -24 },
          { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.25, ease: 'expo.out', immediateRender: false },
          t0 + 1.4,
        );
        phoneUp(t0 + 1.4, true);
        face(t0 + 2.3, 'grin');
        phoneDown(t0 + 2.9);
        pose(t0 + 2.95, 0.35, { armL: 160, foreL: 15, armR: -160, foreR: -15, head: 0 });
        tl.to(body, { y: -34, duration: 0.24, ease: 'power2.out', repeat: 3, yoyo: true }, t0 + 3.05);
        confetti.forEach(function (c, k) {
          const a = (k / confetti.length) * Math.PI * 2,
            r = 220 + ((k * 37) % 260);
          const dx = Math.cos(a) * r * 1.6,
            dy = -Math.abs(Math.sin(a)) * r - 80;
          tl.fromTo(
            c,
            { x: 330, y: 330, rotation: 0, autoAlpha: 1 },
            {
              x: 330 + dx,
              y: 330 + dy,
              rotation: (k % 2 ? 1 : -1) * 220,
              duration: 0.8,
              ease: 'power3.out',
              immediateRender: false,
            },
            t0 + 3.1 + (k % 5) * 0.03,
          )
            .to(
              c,
              {
                y: '+=' + (520 + ((k * 53) % 200)),
                rotation: '+=' + (k % 2 ? 300 : -300),
                duration: 2.6,
                ease: 'power1.in',
              },
              t0 + 3.9 + (k % 5) * 0.03,
            )
            .to(c, { autoAlpha: 0, duration: 0.5 }, t0 + 6.2);
        });
        rest(t0 + 4.4);
      }
      tl.to(meter, { scaleX: i / (N - 1), duration: 1, ease: 'power2.out' }, t0 + 2.2);
      tl.to(spot, { opacity: 0.25 + 0.75 * (i / (N - 1)), duration: 1.2 }, t0 + 2.2).to(
        pool,
        { opacity: 0.3 + 0.7 * (i / (N - 1)), duration: 1.2 },
        t0 + 2.2,
      );
    }
    tl.to(eyes, { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1 }, t0 + durs[i] - 1.1);
  }
  // Reset lighting for the loop.
  tl.set([spot], { opacity: 0.25 }, total - 0.001).set(pool, { opacity: 0.3 }, total - 0.001);
  tl.set({}, {}, total);
  return { timeline: tl, starts, total };
}
