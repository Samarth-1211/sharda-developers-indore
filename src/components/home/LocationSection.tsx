import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { site } from '../../content/site';
import { projectList, projects, type Project } from '../../content/projects';
import type { ImageName } from '../../generated/images';
import { cx } from '../../lib/cx';
import { FxScope } from '../fx/Effects';
import { AmenityArt } from '../project/landing/AmenityArt';
import { Img } from '../ui/Img';
import { ReraChip } from '../ui/primitives';

function MapCard({ project }: { project: Project }) {
  const l = site.home.location;
  const paradise = project.slug === 'paradise';
  return (
    <article data-reveal className="flex flex-col">
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[26px] bg-navy-100 shadow-deep ring-1 ring-white/60">
        {project.mapEmbed ? (
          <iframe
            src={project.mapEmbed}
            title={`${project.name} — ${l.satellite}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex={-1}
            aria-hidden
            // Decorative: the link on top handles interaction; keep keyboard focus out of the map.
            {...{ inert: '' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[-150px] h-[calc(100%+150px)] w-full border-0 transition-transform duration-[1400ms] ease-brand group-hover:scale-[1.04]"
          />
        ) : (
          <Img
            name={project.heroImage}
            alt=""
            sizes="600px"
            className="h-full w-full object-cover"
          />
        )}
        {/* The whole map is one link to the project page. */}
        <Link
          to={project.path}
          aria-label={`${project.name}: ${l.satellite.toLowerCase()} — view project`}
          className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-4 sm:p-6"
        >
          <span className="self-start rounded-full bg-white/95 px-4 py-2 shadow-soft">
            <Img
              name={project.logo}
              alt=""
              sizes="140px"
              className={cx('w-auto', paradise ? 'h-7' : 'h-5')}
            />
          </span>
          <span className="flex items-end justify-between gap-4">
            <span className="text-left">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                {l.satellite}
              </span>
              <span className="mt-1 block font-display text-xl font-extrabold text-white sm:text-2xl">
                {project.location}
              </span>
              <span className="text-sm text-white/80">{project.heroLine}</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-400 text-navy-900 shadow-soft transition-transform group-hover:translate-x-1">
              <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2} />
            </span>
          </span>
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <ReraChip rera={project.rera} className="bg-white" />
        {project.mapsUrl && (
          <a
            href={project.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy-700 underline-offset-4 hover:underline"
          >
            {l.openMaps}
            <ExternalLink aria-hidden className="h-4 w-4" strokeWidth={2} />
            <span className="sr-only"> for {project.name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

function AmenitiesPanel() {
  const l = site.home.location;
  const withAmenities = projectList.filter((p) => p.amenities?.length);
  const [active, setActive] = useState(withAmenities[0]?.slug ?? 'paradise');
  const project = withAmenities.find((p) => p.slug === active) ?? withAmenities[0];
  if (!project?.amenities) return null;
  return (
    <div
      id="amenities"
      data-reveal
      className="mt-16 scroll-mt-28 md:rounded-[30px] md:bg-white md:p-10 md:shadow-card md:ring-1 md:ring-line"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">{l.amenitiesEyebrow}</p>
          <h3 className="mt-3 font-display text-[clamp(26px,3vw,38px)] font-extrabold leading-tight tracking-tight text-navy-900">
            {l.amenitiesTitle}
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Choose a project"
          className="flex gap-1 rounded-full bg-bg p-1 ring-1 ring-line"
        >
          {withAmenities.map((p) => {
            const on = p.slug === active;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="amenity-grid"
                onClick={() => setActive(p.slug)}
                className={cx(
                  'min-h-[44px] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition sm:px-5',
                  on ? 'btn-gold' : 'text-ink-600 hover:text-gold-ink',
                )}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>
      {/* Phones: one row of circles that swipes sideways (no tile boxes). Larger: tile grid. */}
      <div id="amenity-grid" role="tabpanel" aria-label={`${project.name} amenities`}>
        <ul
          key={project.slug}
          className="-mx-5 mt-6 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 pt-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:p-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden"
        >
          {project.amenities.map((a, i) => (
            <li
              key={a}
              className="tile-in flex w-[104px] shrink-0 snap-start flex-col items-center gap-3 text-center transition duration-300 md:w-auto md:rounded-[20px] md:bg-white md:p-4 md:ring-1 md:ring-line md:hover:-translate-y-1 md:hover:shadow-gold md:hover:ring-gold-400/60"
              style={{ '--d': `${i * 0.03}s` } as CSSProperties}
            >
              {/* Illustration (same artwork as the project page), on pure white in a gold-ringed circle. */}
              <span className="block h-[84px] w-[84px] overflow-hidden rounded-full bg-white shadow-gold ring-[1.5px] ring-gold-400 ring-offset-[3px] ring-offset-white [&_svg]:block [&_svg]:h-full [&_svg]:w-full">
                <AmenityArt name={a} />
              </span>
              <span className="text-[13px] font-semibold leading-snug text-navy-900 md:text-[15px]">
                {a}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Phones: two rows of project photos (both colonies, from the project galleries) that swipe
 * sideways together. Asymmetric: the top row is taller, wide and narrow tiles alternate in
 * opposite order on each row, and the lower row starts a little further in.
 */
const STRIP: { image: ImageName; wide: boolean }[][] = [
  [
    { image: 'p-gate-dusk', wide: true },
    { image: 'g-gazebo', wide: false },
    { image: 'p-jacaranda-walk', wide: true },
    { image: 'g-aerial-gazebo', wide: false },
    { image: 'p-pergola', wide: true },
    { image: 'g-circle-garden', wide: false },
  ],
  [
    { image: 'g-gate-day', wide: false },
    { image: 'p-garden-aerial', wide: true },
    { image: 'g-boulevard', wide: false },
    { image: 'p-lawn-gym', wide: true },
    { image: 'g-sculpture', wide: false },
    { image: 'p-linear-park', wide: true },
  ],
];

function findPhoto(image: ImageName) {
  for (const project of projectList) {
    const item = project.gallery.find((g) => g.image === image);
    if (item) return { project, item };
  }
  return null;
}

/** Pixels per second for the strip's auto-scroll. */
const STRIP_SPEED = 28;

/**
 * Auto-scrolls the strip in a seamless loop (the photos are rendered twice and the position
 * wraps by one set's width). Pauses while touched or scrolled by hand and resumes 2.5 s after,
 * runs only while on screen, and stays still with reduced motion.
 */
function useAutoScroll(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let visible = false;
    let holdUntil = 0;
    // One set's width: from the first photo to the first photo of the repeated set.
    const period = () => {
      const row = el.querySelector('ul');
      const a = row?.querySelector<HTMLElement>('li');
      const b = row?.querySelector<HTMLElement>('li[data-copy]');
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const tick = (t: number) => {
      raf = 0;
      if (!visible || reduce.matches) return;
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      if (t >= holdUntil) {
        const w = period();
        pos += (STRIP_SPEED * dt) / 1000;
        if (w > 0 && pos >= w) pos -= w;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !reduce.matches) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const hold = () => {
      holdUntil = performance.now() + 2500;
      pos = el.scrollLeft;
    };
    // A hand scroll past the end of the first set wraps back too, so it never runs out.
    const onScroll = () => {
      if (performance.now() >= holdUntil) return;
      const w = period();
      if (w > 0 && el.scrollLeft >= w) el.scrollLeft -= w;
      pos = el.scrollLeft;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const opts = { passive: true } as const;
    el.addEventListener('pointerdown', hold, opts);
    el.addEventListener('touchstart', hold, opts);
    el.addEventListener('touchmove', hold, opts);
    el.addEventListener('wheel', hold, opts);
    el.addEventListener('scroll', onScroll, opts);
    reduce.addEventListener('change', start);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', hold);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('touchmove', hold);
      el.removeEventListener('wheel', hold);
      el.removeEventListener('scroll', onScroll);
      reduce.removeEventListener('change', start);
    };
  }, [ref]);
}

function PhotoStrip() {
  const ref = useRef<HTMLDivElement>(null);
  useAutoScroll(ref);
  return (
    <div
      ref={ref}
      data-reveal
      className="-mx-5 mt-10 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex w-max flex-col gap-3">
        {STRIP.map((row, r) => (
          <ul key={r} className={cx('flex gap-3', r === 1 && 'pl-12')}>
            {/* The second copy makes the loop seamless; it is hidden from assistive tech. */}
            {[false, true].flatMap((copy) =>
              row.map(({ image, wide }, i) => {
                const found = findPhoto(image);
                if (!found) return null;
                const { project, item } = found;
                return (
                  <li
                    key={`${image}${copy ? '-copy' : ''}`}
                    data-copy={copy && i === 0 ? '' : undefined}
                    aria-hidden={copy || undefined}
                  >
                    <Link
                      to={project.path}
                      tabIndex={copy ? -1 : undefined}
                      draggable={false}
                      className={cx(
                        'group relative block overflow-hidden rounded-[20px] bg-navy-950 shadow-soft ring-1 ring-gold-400/50',
                        r === 0 ? 'h-[210px]' : 'h-[168px]',
                        wide ? 'w-[272px]' : 'w-[178px]',
                      )}
                    >
                      <Img
                        name={image}
                        alt={copy ? '' : item.alt}
                        sizes={wide ? '272px' : '178px'}
                        className="h-full w-full object-cover transition-transform duration-700 group-active:scale-105"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/5 to-transparent"
                      />
                      <span className="absolute inset-x-3.5 bottom-3 text-left">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-200">
                          {projects[project.slug].name}
                        </span>
                        <span className="mt-0.5 block font-display text-[17px] font-bold leading-tight text-white">
                          {item.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              }),
            )}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** "Indore's next address is yours." — satellite views (photo strip on phones) + amenities. */
export function LocationSection() {
  const l = site.home.location;
  return (
    <FxScope className="relative isolate overflow-hidden bg-bg">
      <section
        id="location"
        aria-labelledby="location-title"
        data-section="location"
        className="section-pad"
      >
        <div className="container-content">
          <div data-reveal className="mx-auto max-w-[820px] text-center">
            <p className="eyebrow">{l.eyebrow}</p>
            <h2
              id="location-title"
              className="mt-4 text-balance font-display text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.04] text-navy-900"
            >
              {l.h2a} <span className="text-gold-grad font-serif font-bold">{l.h2b}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[60ch] text-[17px] leading-relaxed">
              <span className="md:hidden">{l.introPhone}</span>
              <span className="hidden md:inline">{l.intro}</span>
            </p>
          </div>
          <div className="md:hidden">
            <PhotoStrip />
          </div>
          <div className="mt-12 hidden gap-8 md:grid md:grid-cols-2 md:gap-10">
            {projectList.map((p) => (
              <MapCard key={p.slug} project={p} />
            ))}
          </div>
          <AmenitiesPanel />
        </div>
      </section>
    </FxScope>
  );
}
