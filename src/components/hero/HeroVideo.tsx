import { useEffect, useRef, useState } from 'react';
import { Img } from '../ui/Img';
import { cx } from '../../lib/cx';

/**
 * Client film "SHARDA PARADISE INDORE" (Sharda Developers YouTube channel, H59Mz6sgFeI),
 * self-hosted as muted web encodes (scripts/encode-films.sh). Self-hosting keeps the film
 * filling the hero everywhere; a YouTube frame is drawn in a corner in Chrome's phone preview.
 */
const FILM = {
  small: '/assets/films/hero-480.mp4',
  large: '/assets/films/hero-720.mp4',
};

/**
 * Muted, looping hero film filling its (positioned) parent like object-fit: cover.
 * The poster paints first; the film loads only after the page has loaded, and never with
 * reduced motion or Save-Data. Phones get the 480p encode, wider screens 720p. It fades in
 * once it is actually playing and pauses while the hero is off screen.
 */
export function HeroVideoBackground({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let t = 0;
    const go = () => {
      t = window.setTimeout(() => {
        setSrc(window.matchMedia('(min-width: 768px)').matches ? FILM.large : FILM.small);
      }, 300);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      window.clearTimeout(t);
    };
  }, []);

  // Play only while the hero is on screen (saves battery and data further down the page).
  useEffect(() => {
    const v = video.current;
    const el = box.current;
    if (!src || !v || !el) return;
    v.muted = true; // set the property too: iOS only autoplays when muted is really on
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) void v.play().catch(() => undefined);
      else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <div
      ref={box}
      aria-hidden
      className={cx('absolute inset-0 overflow-hidden bg-navy-950', className)}
    >
      <Img
        name="hero-film-poster"
        alt=""
        sizes="100vw"
        priority
        className="absolute inset-0 h-full w-full object-cover"
      />
      {src && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => setShown(true)}
          className={cx(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000',
            shown ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
