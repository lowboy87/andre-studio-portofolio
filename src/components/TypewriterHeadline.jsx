import { Fragment, useEffect, useRef, useState } from 'react';

const HEADLINE = 'Ubah ide produk menjadi visual memikat.';
const WORDS = HEADLINE.split(' ').map((text, index, words) => ({
  text,
  start: words.slice(0, index).join(' ').length + (index > 0 ? 1 : 0),
  accent: index === words.length - 1
}));

export default function TypewriterHeadline() {
  const rootRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? HEADLINE.length : 0
  );

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    let count = 0;
    let deleting = false;
    let delay = 1050;
    let inView = true;

    const canAnimate = () => !motion.matches && !document.hidden && inView;
    const schedule = () => {
      clearTimeout(timer);
      if (canAnimate()) timer = setTimeout(tick, delay);
    };

    function tick() {
      if (!canAnimate()) return;
      count += deleting ? -1 : 1;
      setVisibleCount(count);
      if (count === HEADLINE.length) {
        deleting = true;
        delay = 2000;
      } else if (count === 0) {
        deleting = false;
        delay = 650;
      } else {
        delay = deleting ? 35 : 70;
      }
      schedule();
    }

    const syncPlayback = () => {
      setVisibleCount(motion.matches ? HEADLINE.length : count);
      schedule();
    };
    const onPreferenceChange = () => {
      count = 0;
      deleting = false;
      delay = 1050;
      syncPlayback();
    };

    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback();
        }, { threshold: 0.05 })
      : null;

    if (rootRef.current) observer?.observe(rootRef.current);
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', onPreferenceChange);
    syncPlayback();

    return () => {
      clearTimeout(timer);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      motion.removeEventListener('change', onPreferenceChange);
    };
  }, []);

  const cursorWord = WORDS.findIndex((word) => visibleCount <= word.start + word.text.length);

  return (
    <span ref={rootRef}>
      <span className="sr-only">{HEADLINE}</span>
      <span aria-hidden="true">
        {WORDS.map((word, index) => (
          <Fragment key={word.start}>
            <span className={`typewriter-word ${word.accent ? 'font-serif italic font-normal' : ''}`}>
              <span className="typewriter-placeholder">{word.text}</span>
              <span
                className={`typewriter-ink ${word.accent ? 'text-iridescent' : ''}`}
                data-cursor={index === cursorWord ? '' : undefined}
              >
                {word.text.slice(0, Math.max(0, visibleCount - word.start))}
              </span>
            </span>
            {index < WORDS.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
