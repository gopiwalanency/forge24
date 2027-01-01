import { LOGO_GLYPHS } from '../data/logoGlyphs.js';
import { introRunning, onIntroDone } from './intro.js';
import { gsap, liveHeight, SCENE_SCREENS, ScrollTrigger, SplitText } from './motion.js';
import { onJump } from './scroll.js';
import { LOGO_24_BOX, makeSparks } from './sparks.js';

// The scrolling scene at the top of the home page. The film panel turns into a card,
// the cards show the services, a slash cuts through to black, and sparks form the "24".
// The parts are in Services.jsx, Film.jsx and About.jsx; the layout is in styles.css.

// When each part plays, as a share of the whole scene.
const BEATS = {
  turn: [0, 0.1895],
  fan: [0.1895, 0.2229],
  prism: [0.2229, 0.5095],
  cut: [0.5095, 0.6433],
  orb: [0.5765, 1],
};
// Touch screens: the scene is longer (see styles.css) and the cards get a bigger share of it.
const TOUCH_BEATS = {
  turn: [0, 0.1688],
  fan: [0.1688, 0.2013],
  prism: [0.2013, 0.5649],
  cut: [0.5649, 0.6818],
  orb: [0.6234, 1],
};

// The cards stand this many degrees apart, whatever their number.
const STEP = 45;

const SVG = 'http://www.w3.org/2000/svg';
const clamp = gsap.utils.clamp(0, 1);
const part = (p, [from, to]) => clamp((p - from) / (to - from));
const mix = (a, b, t) => a + (b - a) * t;
const inOut = gsap.parseEase('power2.inOut');
const expoOut = gsap.parseEase('expo.out');
const powerIn = gsap.parseEase('power3.in');
const sine = gsap.parseEase('sine.inOut');

// Remembers what was last written, so the page is only touched when a value changes.
function styleWriter() {
  const memo = new Map();
  const put = (el, key, value) => {
    let last = memo.get(el);
    if (!last) memo.set(el, (last = {}));
    if (last[key] === value) return;
    last[key] = value;
    if (key.startsWith('--')) el.style.setProperty(key, value);
    else el.style[key] = value;
  };
  return { put, forget: () => memo.clear() };
}

function makeSolidLogo() {
  const solid = document.createElementNS(SVG, 'svg');
  solid.setAttribute('viewBox', LOGO_24_BOX.join(' '));
  solid.setAttribute('class', 'f24-solid');
  solid.setAttribute('aria-hidden', 'true');
  solid.innerHTML =
    '<defs><linearGradient id="f24-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b52"/><stop offset=".45" stop-color="#ed1734"/><stop offset="1" stop-color="#c8102e"/></linearGradient></defs>' +
    LOGO_GLYPHS.filter((glyph) => glyph.kind === 'accent')
      .map((glyph) => `<path d="${glyph.d}" fill="url(#f24-hot)"/>`)
      .join('');
  return solid;
}

function build(act, phone, touch) {
  const beats = touch ? TOUCH_BEATS : BEATS;
  const $ = (selector, root = act) => root.querySelector(selector);
  const { put, forget } = styleWriter();

  const stage = $('.f24-stage');
  const panel = $('.film-hero');
  // On phones the captions sit under the picture, so only the picture turns.
  const film = $(phone ? '.fm-stage' : '.fh-film', panel);
  const head = $('.fh-head', panel);
  const filmNote = $('.fm-note', panel);
  const bar = $('.fm-bar', panel);
  const prism = $('.f24-prism');
  const faces = [...prism.children];
  const ribbon = $('.f24-ribbon');
  const ribbonText = $('.f24-ribbon-in');
  const ghost = $('.f24-ghost');
  const sharp = $('.f24-sharp');
  const note = $('.f24-note');
  const rim = $('.f24-rim');
  const ink = $('.f24-ink');
  const sayA = $('.f24-say-a');
  const sayB = $('.f24-say-b');
  const header = document.querySelector('.site-header');
  const filmTimeline = gsap.getById('film');

  const count = faces.length;
  const LOOP = count * STEP;
  const LENS = phone ? 1100 : 1500;

  // Parts that only exist while the scene runs.
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;width:0;height:100svh';
  stage.append(probe);

  const filmParts = [...film.children];
  const hand = document.createElement('div');
  hand.className = 'ex f24-hand f24-face';
  hand.innerHTML = faces[0].innerHTML;
  hand.setAttribute('aria-hidden', 'true');
  hand.inert = true;
  film.classList.add('ex-v');
  film.append(hand);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const solid = makeSolidLogo();
  ink.prepend(canvas, solid);
  const smallPhone = phone && window.innerWidth < 600;
  const sparks = makeSparks(canvas, {
    count: smallPhone ? 10000 : 19000,
    dot: !phone ? 1.3 : smallPhone ? 0.9 : 1.45,
    size: phone ? 0.72 : 0.69,
  });

  const shades = faces.map(() => {
    const shade = document.createElement('li');
    shade.className = 'f24-shade f24-dimmer';
    shade.setAttribute('aria-hidden', 'true');
    shade.setAttribute('role', 'presentation');
    prism.append(shade);
    return shade;
  });

  const words = SplitText.create([sayA, sayB], { type: 'words,chars' });
  const charsA = words.chars.filter((char) => sayA.contains(char));
  const charsB = words.chars.filter((char) => sayB.contains(char));
  const marks = [sayA, sayB].map((say) => $('.f24-hl', say));

  // Every size and position, measured again whenever the screen changes.
  let g = {};
  const length = () => g.base + g.pan;

  function measure() {
    gsap.set(panel, { clearProps: 'transform,clipPath,display' });
    const p = panel.getBoundingClientRect();
    const f = film.getBoundingClientRect();
    g = {
      W: stage.clientWidth,
      H: probe.offsetHeight,
      SH: stage.clientHeight,
      top: act.getBoundingClientRect().top + window.scrollY,
      pw: p.width,
      ph: p.height,
      fw: f.width,
      fh: f.height,
      fx: f.left - p.left + f.width / 2,
      fy: f.top - p.top + f.height / 2,
    };
    const headerBox = header.getBoundingClientRect();
    const under = phone ? headerBox.height + 8 : 0;
    const ratio = g.fh / g.fw;
    const noteHeight = note.offsetHeight + 14;
    // Phones: headline, card and note share the visible height, with the same gap between them.
    const fit = (height, most = Infinity) => {
      const room = height - under - noteHeight;
      const font = Math.min(g.W * 0.34, room * 0.25);
      const cap = font * 0.74;
      const card = Math.min(room - cap - 36, (g.W * 0.76) / ratio, 620, most);
      const gap = (room - cap - card) / 3;
      return { font, card, ribbon: under + gap * 0.8 + cap / 2, y: under + gap * 1.9 + cap + card / 2 };
    };
    if (phone) {
      g.S = fit(g.H);
      g.L = fit(g.SH, g.S.card * 1.22);
    }
    // A card is the film turned by 90 degrees.
    g.ch = 2 * Math.round((phone ? g.L.card : Math.min(g.H * 0.62, 600)) / 2);
    g.cw = 2 * Math.round((g.ch * ratio) / 2);
    g.s = g.ch / g.fw;
    g.dx = g.W / 2 - (panel.offsetLeft + g.fx);
    g.cy = phone ? g.L.y : g.H * 0.48;
    g.pt = panel.offsetTop;
    g.pan = Math.max(0, Math.round(g.pt + g.ph + 8 - g.H)); // a hero taller than the screen scrolls up first
    act.style.height = '';
    g.base = act.offsetHeight - g.SH;
    act.style.height = `${g.base + g.SH + g.pan}px`;
    act.style.setProperty('--cw', `${g.cw}px`);
    act.style.setProperty('--ch', `${g.ch}px`);
    prism.style.top = `${g.cy}px`;
    ribbon.style.top = `${phone ? g.L.ribbon : g.cy}px`; // narrow screens: above the cards, not behind them
    if (phone) ribbon.style.fontSize = `${g.L.font}px`;
    g.R = (g.cw / 2 / Math.tan(Math.PI / (360 / STEP))) * 1.05;
    panel.style.transformOrigin = `${g.fx}px ${g.fy}px`;
    hand.style.width = `${g.cw}px`;
    hand.style.height = `${g.ch}px`;
    hand.style.left = `${(g.fw - g.cw) / 2}px`;
    hand.style.top = `${(g.fh - g.ch) / 2}px`;
    g.ribbonWidth = ribbonText.scrollWidth;
    g.radius = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 24;
    forget();

    // Fit the "24" between the header and the last line, and lay the solid logo exactly over the sparks.
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const above = phone ? under : headerBox.height + 14;
    const free = sayB.offsetTop - canvas.offsetTop;
    const K = cw < ch ? (cw / ch) * 1.35 : 1;
    const shape = LOGO_24_BOX[3] / LOGO_24_BOX[2];
    sparks.logoScale = Math.min(
      phone ? 1.08 : 1,
      ((free - (phone ? g.SH - g.H : 0) - above) * (phone ? 0.62 : 0.72)) / (0.4 * K * ch * 1.5 * shape),
    );
    const mid = above + (free - above) * 0.5;
    sparks.logoY = (1 - (2 * mid) / ch) / (0.8 * K);
    const width = 1.5 * sparks.logoScale * 0.4 * K * ch;
    solid.style.cssText = `width:${width}px;left:${(cw - width) / 2}px;top:${canvas.offsetTop + mid - (width * shape) / 2}px;opacity:0`;
    Object.assign(g, { K, canvasHeight: ch, above, free, mid, sayAEnd: sayA.offsetTop + sayA.offsetHeight });
    settle(true);
  }

  // Phones: where everything stands for the height that is visible right now.
  function settle(force) {
    if (!phone) {
      Object.assign(g, { scale: 1, y: g.cy, visible: g.H, ribbonScale: 1 });
      return false;
    }
    const over = Math.max(0, window.scrollY - g.top - length());
    const visible = Math.max(g.H, Math.min(g.SH, liveHeight.now + over));
    if (!force && visible === g.visible) return false;
    const q = g.SH - g.H > 1 ? (visible - g.H) / (g.SH - g.H) : 1;
    const gap = g.SH - visible;
    g.visible = visible;
    g.scale = mix(g.S.card, g.L.card, q) / g.L.card;
    g.y = mix(g.S.y, g.L.y, q);
    g.ribbonScale = mix(g.S.font, g.L.font, q) / g.L.font;
    prism.style.transform = `translate3d(0,${(g.y - g.cy).toFixed(1)}px,0) scale(${g.scale.toFixed(4)})`;
    ribbon.style.transform = `translateY(-52%) translateY(${(mix(g.S.ribbon, g.L.ribbon, q) - g.L.ribbon).toFixed(1)}px)`;
    note.style.transform = `translate3d(0,${(-gap).toFixed(1)}px,0)`;
    sayB.style.transform = note.style.transform;
    const middle = g.above + (g.free - gap - g.above) * 0.5;
    const orbMiddle = g.sayAEnd + (visible - g.sayAEnd) * 0.5;
    sparks.logoY = (1 - (2 * middle) / g.canvasHeight) / (0.8 * g.K);
    sparks.orbY = 1 - (2 * orbMiddle) / g.canvasHeight;
    solid.style.transform = `translate3d(0,${(middle - g.mid).toFixed(1)}px,0)`;
    return true;
  }

  // The film redraws a whole illustration every frame, so it rests while its panel turns.
  let filmResting = false;
  function restFilm(turning) {
    panel.classList.toggle('f24-rest', turning);
    if (!filmTimeline) return;
    if (turning && !filmTimeline.paused()) {
      filmResting = true;
      filmTimeline.pause();
    } else if (!turning && filmResting) {
      filmResting = false;
      filmTimeline.play();
    }
  }

  // The cards have their own steady motion: scrolling only says which one to turn to,
  // and they always come to rest facing the reader.
  const deck = { angle: 0, wanted: 0, spread: 0, live: false, still: 0 };
  function turnCards(delta, moved) {
    if (!deck.live) return;
    deck.still = moved ? 0 : deck.still + delta;
    const resting = deck.still > 200;
    const i = Math.floor(deck.wanted);
    const goal = (resting ? Math.round(deck.wanted) : i + sine(clamp((deck.wanted - i - 0.1) / 0.8))) * STEP;
    const gap = goal - deck.angle;
    deck.angle =
      Math.abs(gap) < 0.02 ? goal : deck.angle + gap * (1 - Math.exp(-delta / (resting ? 150 : touch ? 160 : 105)));
    showCards(Math.abs(gap) < 7);
  }
  function showCards(calm) {
    const front = Math.round(deck.angle / STEP);
    faces.forEach((face, i) => {
      const shade = shades[i];
      const away = ((((i * STEP - deck.angle + LOOP * 1.5) % LOOP) + LOOP) % LOOP) - LOOP / 2;
      const turned = Math.abs(away);
      const seen = turned < 80 && (i === front || deck.spread > 0);
      put(face, 'opacity', seen ? 1 : 0);
      put(face, 'pointerEvents', calm && i === front ? 'auto' : 'none');
      if (!seen) {
        put(shade, 'opacity', 0);
        return;
      }
      const depth = (g.R * (i ? deck.spread : 1)).toFixed(1);
      const transform = `perspective(${LENS}px) translateZ(${(-g.R).toFixed(1)}px) rotateY(${away.toFixed(2)}deg) translateZ(${depth}px)`;
      const layer = i === front ? '2' : '1';
      put(face, 'transform', transform);
      put(face, 'zIndex', layer);
      put(shade, 'transform', transform);
      put(shade, 'zIndex', layer);
      put(shade, 'opacity', +(0.55 * clamp(turned / 120)).toFixed(3));
    });
  }

  function drawTurn(turn, pan) {
    restFilm(turn > 0.004);
    put(head, 'pointerEvents', turn > 0.2 ? 'none' : '');
    if (turn >= 1) {
      put(panel, 'display', 'none');
      return;
    }
    const e = inOut(turn);
    const crop = inOut(part(turn, [0.35, 1]));
    const swap = inOut(part(turn, [0.12, 0.8]));
    const y = mix(-pan, g.y - g.pt - g.fy, e);
    put(panel, 'display', '');
    put(
      panel,
      'transform',
      `translate3d(${g.dx * e}px,${y}px,0) rotate(${90 * e}deg) scale(${mix(1, g.s * g.scale, e)})`,
    );
    const top = (g.fy - g.fh / 2) * crop;
    const right = (g.pw - g.fx - g.fw / 2) * crop;
    const bottom = (g.ph - g.fy - g.fh / 2) * crop;
    const left = (g.fx - g.fw / 2) * crop;
    const round = mix(g.radius, 22 / g.s, crop);
    put(
      panel,
      'clipPath',
      crop ? `inset(${top}px ${right}px ${bottom}px ${left}px round ${round}px)` : 'none',
    );
    put(head, 'opacity', 1 - part(turn, [0.08, 0.45]));
    put(filmNote, 'opacity', 1 - part(turn, [0.02, 0.2]));
    if (phone) put(bar, 'opacity', 1 - part(turn, [0.02, 0.2]));
    filmParts.forEach((el) => put(el, 'transform', swap ? `translate3d(${-104 * swap}%,0,0)` : 'none'));
    put(hand, 'visibility', swap ? 'visible' : 'hidden');
    put(hand, 'transform', `translate3d(${(1 - swap) * g.fw * 1.04}px,0,0) rotate(-90deg) scale(${1 / g.s})`);
  }

  function drawRibbon(p, shown) {
    put(ribbon, 'visibility', shown ? 'visible' : 'hidden');
    if (!shown) return;
    const x = mix(g.W * 0.25, g.W - g.ribbonWidth * g.ribbonScale, part(p, [0, beats.cut[1]]));
    put(ghost, 'visibility', shown < 1 ? 'inherit' : 'hidden');
    put(ghost, 'opacity', +(clamp(shown * 2.4) * (1 - part(shown, [0.6, 1]))).toFixed(3));
    put(sharp, 'opacity', +part(shown, [0.5, 1]).toFixed(3));
    put(
      ribbonText,
      'transform',
      `translate3d(${x}px,0,0)${g.ribbonScale < 1 ? ` scale(${g.ribbonScale.toFixed(4)})` : ''}`,
    );
  }

  // The slash.
  function drawCut(cut) {
    const on = cut > 0 ? 'visible' : 'hidden';
    put(ink, 'visibility', on);
    put(rim, 'visibility', cut < 1 ? on : 'hidden');
    if (cut >= 1) put(ink, 'clipPath', 'none');
    if (cut <= 0 || cut >= 1) return;
    const lean = Math.tan((28 * Math.PI) / 180);
    const reach = expoOut(part(cut, [0, 0.35])) * g.SH;
    const open = powerIn(part(cut, [0.18, 1])) * (g.W / 2 + g.SH * 0.62 * lean + 20) * 1.08;
    const half = mix((reach / 2) * 1.02, g.SH * 0.62, part(cut, [0.35, 0.6]));
    const q = half * lean;
    const cx = g.W / 2;
    const cy = g.y;
    const slash = (x) =>
      `polygon(${cx + q - x}px ${cy - half}px,${cx + q + x}px ${cy - half}px,${cx - q + x}px ${cy + half}px,${cx - q - x}px ${cy + half}px)`;
    put(ink, 'clipPath', slash(open));
    put(rim, 'clipPath', slash(open + 3 + 10 * part(cut, [0.15, 0.6])));
  }

  function drawChars(list, shown, gone) {
    list.forEach((char, i) => {
      const from = (i / list.length) * 0.6;
      const k = inOut(part(shown, [from, from + 0.4]));
      put(char, 'opacity', +(k * (1 - gone)).toFixed(3));
      put(char, 'transform', k < 1 ? `translateY(${((1 - k) * 0.32).toFixed(3)}em)` : 'none');
      put(char, 'filter', k > 0 && k < 0.98 ? `blur(${((1 - k) * 0.13).toFixed(3)}em)` : 'none');
    });
  }
  function drawMark(mark, width, opacity) {
    put(mark, '--w', `${(width * 100).toFixed(1)}%`);
    put(mark, 'opacity', +opacity.toFixed(3));
  }

  // Sparks gather, glow, form the "24", then cool into solid metal.
  function drawSparks(orb, cut) {
    sparks.form = expoOut(part(orb, [0, 0.2]));
    sparks.scatter = inOut(part(orb, [0.22, 0.52]));
    sparks.forge = inOut(part(orb, [0.56, 0.8]));
    sparks.metal = inOut(part(orb, [0.78, 0.9]));
    sparks.on = cut > 0 && sparks.metal < 1;
    const { metal } = sparks;
    put(canvas, 'visibility', metal < 1 ? 'inherit' : 'hidden');
    put(solid, 'opacity', metal);
    put(
      solid,
      'filter',
      metal > 0 && metal < 1 ? `brightness(${(1 + 1.1 * (1 - metal)).toFixed(2)})` : 'none',
    );
    if (cut <= 0) return;
    drawChars(charsA, part(orb, [0.12, 0.34]), part(orb, [0.5, 0.6]));
    drawChars(charsB, part(orb, [0.62, 0.84]), 0);
    drawMark(marks[0], part(orb, [0.24, 0.31]), 1 - part(orb, [0.5, 0.58]));
    drawMark(marks[1], part(orb, [0.74, 0.81]), 1);
  }

  function draw(distance) {
    const p = clamp((distance - g.pan) / g.base);
    const turn = part(p, beats.turn);
    const cut = part(p, beats.cut);
    drawTurn(turn, Math.min(distance, g.pan));
    deck.live = turn >= 1 && cut < 1;
    deck.wanted = part(p, beats.prism) * (count - 1);
    deck.spread = inOut(part(p, beats.fan));
    if (!deck.live) deck.angle = deck.wanted * STEP;
    put(prism, 'visibility', deck.live ? 'visible' : 'hidden');
    drawRibbon(p, cut < 1 ? part(turn, [0.3, 0.85]) : 0);
    put(note, 'opacity', +(part(turn, [0.8, 1]) * (1 - part(cut, [0, 0.25]))).toFixed(3));
    drawCut(cut);
    drawSparks(part(p, beats.orb), cut);
  }

  measure();
  let shown = 0;
  const trigger = ScrollTrigger.create({
    trigger: act,
    start: 'top top',
    end: () => `+=${length()}`,
    onRefreshInit: measure,
    onRefresh: (self) => {
      shown = self.progress * length();
      draw(shown);
      if (deck.live) showCards(true);
    },
  });

  const tick = (time, delta) => {
    const target = trigger.progress * length();
    const gap = target - shown;
    const moved = settle();
    if (gap || moved) {
      shown =
        !touch || Math.abs(gap) < 0.4 ? target : shown + gap * (1 - Math.exp(-Math.min(delta, 50) / 80));
      draw(shown);
    }
    turnCards(Math.min(delta, 50), Math.abs(gap) > 0.4);
    const end = g.top + g.SH + length();
    if (sparks.on && window.scrollY < end) sparks.render();
  };

  // After a jump there is nothing to glide from, so everything is put in place at once.
  const stopJump = onJump(() => {
    shown = trigger.progress * length();
    draw(shown);
    deck.angle = Math.round(deck.wanted) * STEP;
    if (deck.live) showCards(true);
  });

  draw(0);
  gsap.ticker.add(tick);
  // The first picture is the slow one, so draw it before anyone gets there.
  const warmUp = setTimeout(() => {
    if (!sparks.on) sparks.render();
  }, 2200);

  // Keyboard users: focusing a card brings it to the front.
  const listeners = new AbortController();
  faces.forEach((face, i) => {
    const [from, to] = beats.prism;
    face
      .querySelector('a')
      .addEventListener(
        'focus',
        () => window.scrollTo(0, g.top + g.pan + g.base * mix(from, to, i / (count - 1))),
        { signal: listeners.signal },
      );
  });

  return () => {
    clearTimeout(warmUp);
    listeners.abort();
    stopJump();
    gsap.ticker.remove(tick);
    panel.classList.remove('f24-rest');
    if (filmResting) filmTimeline.play();
    film.classList.remove('ex-v');
    words.revert();
    sparks.destroy();
    [probe, hand, canvas, solid, ...shades].forEach((el) => el.remove());
    [act, panel, head, filmNote, bar, prism, ribbon, ribbonText, ghost, sharp, note, rim, ink, sayA, sayB]
      .concat(faces, filmParts)
      .forEach((el) => el.removeAttribute('style'));
  };
}

export default function homeScene(act) {
  const media = gsap.matchMedia();
  media.add(SCENE_SCREENS, ({ conditions }) =>
    conditions.full ? build(act, !conditions.wide, conditions.touch) : undefined,
  );

  // Photos are decoded one by one while nobody is waiting for them, so none stalls the scroll.
  const later = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 120));
  const decode = async () => {
    for (const photo of document.querySelectorAll('.f24-spic, .f24-pic')) {
      await new Promise(later);
      await photo.decode().catch(() => {});
    }
  };
  const stopWaiting = introRunning() ? onIntroDone(decode) : undefined;
  if (!stopWaiting) decode();

  return () => {
    stopWaiting?.();
    media.revert();
  };
}
