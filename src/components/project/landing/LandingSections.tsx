import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Clock,
  Factory,
  GraduationCap,
  House,
  Landmark,
  Milestone,
  Plane,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { projects, type PlaceIcon, type Project } from '../../../content/projects';
import { Img } from '../../ui/Img';
import { cx } from '../../../lib/cx';
import { AmenityArt } from './AmenityArt';
import { PhotoSlider } from './PhotoSlider';
import { useEnquiry } from './enquiryContext';

/* ------------------------------------------------------------------ Hero */

export function LandingHero({ project }: { project: Project }) {
  const enquire = useEnquiry();
  const hero = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // As the next section slides up over the sticky hero, ease the hero content back:
  // scale 1 → 0.95 and opacity 1 → 0.4. Off for reduced motion.
  useEffect(() => {
    const el = hero.current;
    const c = content.current;
    if (!el || !c) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const apply = () => {
      raf = 0;
      const motion = !reduce.matches && document.documentElement.classList.contains('motion-ok');
      if (!motion) {
        c.style.removeProperty('transform');
        c.style.removeProperty('opacity');
        return;
      }
      const p = Math.min(Math.max(window.scrollY / Math.max(el.offsetHeight, 1), 0), 1);
      c.style.transform = `scale(${(1 - 0.05 * p).toFixed(4)})`;
      c.style.opacity = (1 - 0.6 * p).toFixed(3);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduce.addEventListener('change', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduce.removeEventListener('change', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={hero}
      className={cx('pl-hero', `pl-hero--${project.slug}`)}
      data-section="hero"
      aria-labelledby="pl-h1"
    >
      <div className="pl-hero__bg" aria-hidden>
        <Img name={project.landing.banner} alt="" sizes="100vw" priority />
      </div>
      <div ref={content} className="pl-hero__content">
        <span className="pl-hero__mark">
          <Img
            name={project.landing.heroLogo}
            alt={project.name}
            className="pl-hero__logo"
            sizes="(min-width: 768px) 260px, 200px"
            priority
          />
        </span>
        <h1 id="pl-h1">
          {project.h1a} {project.h1b}
        </h1>
        <div className="pl-hero__ctas">
          <button
            type="button"
            className="pl-hero__btn pl-hero__btn--primary"
            onClick={() => enquire('visit')}
          >
            Enquire now
          </button>
          <button
            type="button"
            className="pl-hero__btn pl-hero__btn--ghost"
            onClick={() => enquire('brochure')}
          >
            Download brochure
          </button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Intro */

/** Leaf bullet (solid leaf glyph, 576×512). */
function Leaf() {
  return (
    <svg viewBox="0 0 576 512" aria-hidden>
      <path d="M546.2 9.7c-5.6-12.5-21.6-13-28.3-1.2C486.9 62.4 431.4 96 368 96h-80C182 96 96 182 96 288c0 7 .8 13.7 1.5 20.5C161.3 262.8 253.4 224 384 224c8.8 0 16 7.2 16 16s-7.2 16-16 16C132.6 256 26 410.1 2.4 468c-6.6 16.3 1.2 34.9 17.5 41.6 16.4 6.8 35-1.1 41.8-17.3 1.5-3.6 20.9-47.9 71.9-90.6 32.4 43.9 94 85.8 174.9 77.2C465.5 467.5 576 326.7 576 154.3c0-50.2-10.8-102.2-29.8-144.6z" />
    </svg>
  );
}

export function LandingIntro({ project }: { project: Project }) {
  const enquire = useEnquiry();
  const { introImage, bullets } = project.landing;
  return (
    <section className="pl-intro" data-section="intro" aria-label={`About ${project.name}`}>
      <div className="pl-intro__media">
        <Img name={introImage.image} alt={introImage.alt} sizes="(min-width: 1025px) 50vw, 100vw" />
      </div>
      <div className="pl-intro__text pl-anim-right" data-reveal="pl">
        <p>{project.heroBody}</p>
        <ul className="pl-intro__list">
          {bullets.map((b) => (
            <li key={b}>
              <Leaf />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="pl-intro__cta">
          <button type="button" className="pl-btn" onClick={() => enquire('brochure')}>
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Amenities */

export function LandingAmenities({ project }: { project: Project }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdges({
      start: t.scrollLeft <= 4,
      end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4,
    });
  }, []);
  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);
  const step = (dir: 1 | -1) => {
    const t = track.current;
    const slide = t?.firstElementChild as HTMLElement | null;
    if (!t || !slide) return;
    t.scrollBy({ left: dir * (slide.offsetWidth + 20) });
  };

  return (
    <div className="pl-amen-band">
      <section
        className="pl-amen"
        id="amenities"
        data-section="amenities"
        aria-labelledby="pl-amen-title"
      >
        <div className="pl-amen__head">
          <p className="pl-amen__eyebrow">Amenities</p>
          <h2 className="pl-amen__title" id="pl-amen-title">
            {project.slug === 'greens' ? 'Life, Lived In' : 'Life, Crafted In'}{' '}
            <em>{project.slug === 'greens' ? 'Green' : 'Paradise'}</em>
          </h2>
        </div>

        <div className="pl-amen__carousel">
          <button
            type="button"
            className="pl-amen__arrow"
            aria-label="Previous amenity photos"
            disabled={edges.start}
            onClick={() => step(-1)}
          >
            ‹
          </button>
          <div ref={track} className="pl-amen__track" onScroll={update}>
            {project.landing.amenityPhotos.map((p) => (
              <div key={p.image} className="pl-amen__slide">
                <Img
                  name={p.image}
                  alt={p.alt}
                  sizes="(min-width: 1025px) 320px, (min-width: 768px) 45vw, 82vw"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            className="pl-amen__arrow"
            aria-label="Next amenity photos"
            disabled={edges.end}
            onClick={() => step(1)}
          >
            ›
          </button>
        </div>

        {project.amenities && (
          <ul className="pl-amen__grid">
            {project.amenities.map((a) => (
              <li key={a} className="pl-amen__item">
                <span className="pl-amen__icon">
                  <AmenityArt name={a} />
                </span>
                <p>{a}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------ Location & connectivity */

const PLACE_ICONS: Record<PlaceIcon, LucideIcon> = {
  home: House,
  plane: Plane,
  highway: Route,
  corridor: Milestone,
  road: Route,
  school: GraduationCap,
  office: Building2,
  temple: Landmark,
  factory: Factory,
};

export function LandingConnectivity({ project }: { project: Project }) {
  const c = project.landing.connectivity;
  return (
    <section
      className="pl-loc"
      id="location"
      data-section="location"
      aria-labelledby="pl-loc-title"
    >
      <div className="pl-loc__head">
        <div>
          <p className="pl-loc__eyebrow">Location &amp; Connectivity</p>
          <h2 className="pl-loc__title" id="pl-loc-title">
            {c.titleA} <em>{c.titleEm}</em> {c.titleB}
          </h2>
        </div>
        <p className="pl-loc__sub">{c.sub}</p>
      </div>

      <div className="pl-route">
        <div className="pl-route__head">
          <h3>{c.routeTitle}</h3>
          <span>{c.routeTag}</span>
        </div>
        <ol className="pl-road">
          {c.stops.map((s, i) => {
            const Icon = PLACE_ICONS[s.icon];
            return (
              <li key={s.label} className={cx('pl-stop', i === 0 && 'pl-stop--home')}>
                <span className="pl-stop__dot">
                  <Icon aria-hidden strokeWidth={1.75} />
                </span>
                <p className="pl-stop__label">{s.label}</p>
                <p className="pl-stop__meta">{s.meta}</p>
              </li>
            );
          })}
        </ol>
        <div className="pl-route__foot">
          {c.routeCards.map((r) => (
            <div key={r.title} className="pl-route__card">
              <h4>{r.title}</h4>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pl-around__head">
        <h3>What&rsquo;s Around You</h3>
        <p>{c.aroundSub}</p>
      </div>
      <ul className="pl-around" style={{ ['--pl-cols' as string]: Math.min(c.around.length, 5) }}>
        {c.around.map((a) => {
          const Icon = PLACE_ICONS[a.icon];
          return (
            <li key={a.name} className="pl-card">
              <span className="pl-card__icon">
                <Icon aria-hidden strokeWidth={1.5} />
              </span>
              <p className="pl-card__cat">{a.category}</p>
              <h4>{a.name}</h4>
              <span className="pl-card__dist">
                <Clock aria-hidden strokeWidth={2} />
                {a.distance}
              </span>
              <p className="pl-card__desc">{a.body}</p>
            </li>
          );
        })}
      </ul>
      <p className="pl-loc__note">{c.note}</p>
    </section>
  );
}

/* --------------------------------------------- Live view / gallery bands */

export function LandingPhotoBand({
  title,
  photos,
  filled,
  id,
}: {
  title: string;
  photos: Project['landing']['amenityPhotos'];
  filled?: boolean;
  id: string;
}) {
  return (
    <section
      className={cx('pl-band', filled && 'pl-band--filled')}
      id={id}
      data-section={id}
      aria-label={title}
    >
      <div className="pl-band__inner">
        <div className="pl-band__title">
          <h3>{title}</h3>
          <div className="pl-band__rule" aria-hidden />
        </div>
        <PhotoSlider photos={photos} label={title} />
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Map & nav */

export function LandingMap({ project }: { project: Project }) {
  return (
    <div className="pl-map" data-section="map">
      <iframe
        title={`${project.name} on Google Maps`}
        src={project.landing.mapEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

export function LandingPropertyNav({ project }: { project: Project }) {
  const isParadise = project.slug === 'paradise';
  const other = isParadise ? projects.greens : projects.paradise;
  return (
    <nav className="pl-nav" aria-label="More properties">
      <div className="pl-nav__inner">
        {isParadise ? (
          <Link to={other.path} className="is-next">
            Next property <span aria-hidden>&rarr;</span>
          </Link>
        ) : (
          <Link to={other.path}>
            <span aria-hidden>&larr;</span> Previous property
          </Link>
        )}
      </div>
    </nav>
  );
}
