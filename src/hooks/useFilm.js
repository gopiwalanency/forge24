import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { introRunning, onIntroDone } from '../lib/intro.js';
import { gsap, reducedMotion } from '../lib/motion.js';
import { buildFilm } from '../lib/filmTimeline.js';

// Plays the hero film while it is on screen and keeps the captions and chapter
// buttons in step with it.
export default function useFilm(chapters) {
  const stage = useRef(null);
  const svg = useRef(null);
  const fills = useRef([]);
  const film = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  useLayoutEffect(() => {
    const context = gsap.context(() => {});
    let timeline;
    let starts;
    let total;

    const sets = [...svg.current.querySelectorAll('.fm-set')];
    let shownChapter = -1;

    const sync = (time) => {
      let index = starts.findLastIndex((start) => time >= start);
      if (index < 0) index = 0;
      if (index !== shownChapter) {
        shownChapter = index;
        setChapter(index);
        // Only the open chapter and the one it leaves behind keep moving.
        sets.forEach((set, i) => set.classList.toggle('fm-idle', i !== index && i !== index - 1));
      }
      setEnded(index === chapters.length - 1 && time > starts[index] + 4.7);
      fills.current.forEach((fill, i) => {
        let progress = i < index ? 1 : 0;
        if (i === index) progress = Math.min(1, (time - starts[i]) / chapters[i].seconds);
        fill.style.transform = `scaleX(${progress.toFixed(3)})`;
      });
    };

    context.add(() => {
      ({ timeline, starts, total } = buildFilm(svg.current, chapters, sync));
    });

    let userPaused = false;
    let inView = false;
    let introReady = !introRunning();
    let started = !introReady;

    // Until the film first plays, show the founder on stage. When the logo intro
    // runs, hold the opening frame so she walks in right after it.
    if (introReady) timeline.time(3.4);
    sync(timeline.time());

    const update = () => {
      const go = introReady && inView && !userPaused && !document.hidden;
      if (go && timeline.paused()) {
        if (!started) {
          started = true;
          timeline.time(0);
        }
        timeline.play();
        setPlaying(true);
      } else if (!go && !timeline.paused()) {
        timeline.pause();
        setPlaying(false);
      }
    };
    const play = () => {
      userPaused = false;
      timeline.play();
      setPlaying(true);
    };

    if (reducedMotion) {
      userPaused = true;
      timeline.time(starts[1] - 0.01);
      sync(starts[1] - 0.01);
    }

    film.current = {
      toggle() {
        started = true;
        if (timeline.paused()) {
          play();
        } else {
          userPaused = true;
          timeline.pause();
          setPlaying(false);
        }
      },
      goTo(index) {
        const time = reducedMotion
          ? Math.min(starts[index] + chapters[index].seconds, total) - 0.01
          : starts[index] + 0.001;
        started = true;
        timeline.time(time);
        sync(time);
        if (!reducedMotion) play();
      },
      replay() {
        timeline.time(0);
        sync(0);
        play();
      },
    };

    const removeIntro = onIntroDone(() => {
      introReady = true;
      update();
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.35 },
    );
    observer.observe(stage.current);
    document.addEventListener('visibilitychange', update);

    return () => {
      removeIntro();
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      context.revert();
    };
  }, [chapters]);

  return {
    stage,
    svg,
    fills,
    chapter,
    playing,
    ended,
    toggle: useCallback(() => film.current.toggle(), []),
    goTo: useCallback((index) => film.current.goTo(index), []),
    replay: useCallback(() => film.current.replay(), []),
  };
}
