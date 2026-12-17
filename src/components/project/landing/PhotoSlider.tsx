import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PhotoItem } from '../../../content/projects';
import { Img } from '../../ui/Img';
import { cx } from '../../../lib/cx';

const AUTOPLAY_MS = 8000;
const SLIDE_MS = 400;

/**
 * Image slider: horizontal slide (400ms easeOutQuad), looping, autoplay every 8s while at
 * least half of it is on screen (stops for good once the visitor interacts), arrows,
 * keyboard, swipe/drag, and a thumbnail strip below.
 */
export function PhotoSlider({ photos, label }: { photos: PhotoItem[]; label: string }) {
  const [state, setState] = useState({ index: 0, prev: -1, dir: 'next' as 'next' | 'prev' });
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [thumbEdges, setThumbEdges] = useState({ start: true, end: true });
  const n = photos.length;

  const go = useCallback(
    (to: number, dir?: 'next' | 'prev') => {
      setState((s) => {
        const index = ((to % n) + n) % n;
        if (index === s.index) return s;
        return { index, prev: s.index, dir: dir ?? (index > s.index ? 'next' : 'prev') };
      });
    },
    [n],
  );
  const user = (fn: () => void) => {
    setStopped(true);
    fn();
  };

  // Clear the leaving slide once its animation is done.
  useEffect(() => {
    if (state.prev < 0) return;
    const t = setTimeout(() => setState((s) => ({ ...s, prev: -1 })), SLIDE_MS + 30);
    return () => clearTimeout(t);
  }, [state]);

  // Autoplay only while ≥ 50% visible, and never with reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setVisible((entries[0]?.intersectionRatio ?? 0) >= 0.5),
      { threshold: [0, 0.5, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || stopped || n < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(state.index + 1, 'next'), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [visible, stopped, state.index, go, n]);

  // Keep the active thumbnail in view (scrolls the strip only, never the page).
  const updateEdges = useCallback(() => {
    const s = scroller.current;
    if (!s) return;
    setThumbEdges({
      start: s.scrollLeft <= 2,
      end: s.scrollLeft + s.clientWidth >= s.scrollWidth - 2,
    });
  }, []);
  useEffect(() => {
    const s = scroller.current;
    const t = s?.children[state.index] as HTMLElement | undefined;
    if (!s || !t) return;
    const left = t.offsetLeft - s.offsetLeft;
    if (left < s.scrollLeft || left + t.offsetWidth > s.scrollLeft + s.clientWidth) {
      s.scrollTo({ left: Math.max(0, left - 3) });
    }
  }, [state.index]);
  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // Keyboard (arrow keys while focus is inside), swipe / drag and click-to-stop on the stage.
  const stage = useRef<HTMLDivElement>(null);
  const indexRef = useRef(state.index);
  indexRef.current = state.index;
  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const step = (d: 1 | -1) => {
      setStopped(true);
      go(indexRef.current + d, d > 0 ? 'next' : 'prev');
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    let drag: { x: number; y: number; id: number } | null = null;
    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    };
    const onUp = (e: PointerEvent) => {
      const d = drag;
      drag = null;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) step(dx < 0 ? 1 : -1);
    };
    const onCancel = () => (drag = null);
    const onClick = () => setStopped(true);
    el.addEventListener('keydown', onKey);
    st.addEventListener('pointerdown', onDown);
    st.addEventListener('pointerup', onUp);
    st.addEventListener('pointercancel', onCancel);
    st.addEventListener('click', onClick);
    return () => {
      el.removeEventListener('keydown', onKey);
      st.removeEventListener('pointerdown', onDown);
      st.removeEventListener('pointerup', onUp);
      st.removeEventListener('pointercancel', onCancel);
      st.removeEventListener('click', onClick);
    };
  }, [go]);

  return (
    <div
      ref={root}
      className="pl-ss"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div ref={stage} className="pl-ss__stage">
        {photos.map((p, i) => (
          <div
            key={p.image}
            className={cx(
              'pl-ss__slide',
              i === state.index && 'is-active',
              i === state.prev && 'is-leaving',
              (i === state.index || i === state.prev) && state.prev >= 0 && `dir-${state.dir}`,
            )}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={i !== state.index}
          >
            <Img
              name={p.image}
              alt={p.alt}
              sizes="(min-width: 1140px) 740px, 100vw"
              draggable={false}
            />
          </div>
        ))}
        {n > 1 && (
          <>
            <button
              type="button"
              className="pl-ss__arrow pl-ss__arrow--prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                user(() => go(state.index - 1, 'prev'));
              }}
            >
              <ChevronLeft aria-hidden strokeWidth={1.25} />
            </button>
            <button
              type="button"
              className="pl-ss__arrow pl-ss__arrow--next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                user(() => go(state.index + 1, 'next'));
              }}
            >
              <ChevronRight aria-hidden strokeWidth={1.25} />
            </button>
          </>
        )}
      </div>

      <div className="pl-ss__thumbs">
        <div ref={scroller} className="pl-ss__scroller" onScroll={updateEdges}>
          {photos.map((p, i) => (
            <button
              key={p.image}
              type="button"
              className={cx('pl-ss__thumb', i === state.index && 'is-active')}
              aria-label={`Show image ${i + 1}: ${p.alt}`}
              aria-current={i === state.index}
              onClick={() => user(() => go(i))}
            >
              <Img name={p.image} alt="" sizes="120px" draggable={false} />
            </button>
          ))}
        </div>
        {!thumbEdges.start && (
          <button
            type="button"
            className="pl-ss__tarrow pl-ss__tarrow--prev"
            aria-label="Scroll thumbnails left"
            onClick={() => scroller.current?.scrollBy({ left: -252 })}
          >
            <ChevronLeft aria-hidden strokeWidth={3} />
          </button>
        )}
        {!thumbEdges.end && (
          <button
            type="button"
            className="pl-ss__tarrow pl-ss__tarrow--next"
            aria-label="Scroll thumbnails right"
            onClick={() => scroller.current?.scrollBy({ left: 252 })}
          >
            <ChevronRight aria-hidden strokeWidth={3} />
          </button>
        )}
      </div>
    </div>
  );
}
