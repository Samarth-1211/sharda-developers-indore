import { useEffect, useState } from 'react';
import { Img } from '../ui/Img';
import { cx } from '../../lib/cx';

/** Client film on YouTube: "SHARDA PARADISE INDORE" (Sharda Developers channel). */
const HERO_FILM = { id: 'H59Mz6sgFeI', title: 'Sharda Paradise, Indore — film' };

const HOST = 'https://www.youtube-nocookie.com/embed/';

/**
 * Muted, looping YouTube film filling its (positioned) parent like object-fit: cover.
 * The poster paints first; the player loads only after the page has loaded, and never with
 * reduced motion or Save-Data. It fades in once the player has had a moment to start.
 */
export function HeroVideoBackground({ className }: { className?: string }) {
  const [load, setLoad] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let t = 0;
    const go = () => {
      t = window.setTimeout(() => setLoad(true), 400);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      window.clearTimeout(t);
    };
  }, []);

  const { id } = HERO_FILM;
  const src =
    `${HOST}${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1&fs=0` +
    '&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0';

  return (
    <div
      aria-hidden
      className={cx(
        'absolute inset-0 overflow-hidden bg-navy-950 [container-type:size]',
        className,
      )}
    >
      <Img
        name="hero-film-poster"
        alt=""
        sizes="100vw"
        priority
        className="absolute inset-0 h-full w-full object-cover"
      />
      {load && (
        <iframe
          src={src}
          title={HERO_FILM.title}
          tabIndex={-1}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => window.setTimeout(() => setShown(true), 900)}
          className={cx(
            'hero-video-frame transition-opacity duration-1000',
            shown ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
