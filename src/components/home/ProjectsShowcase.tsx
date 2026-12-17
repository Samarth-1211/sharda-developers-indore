import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { site } from '../../content/site';
import { projectList, type Project } from '../../content/projects';
import { cx } from '../../lib/cx';
import { FxScope } from '../fx/Effects';
import { Img } from '../ui/Img';
import { ReraChip, StatusChip } from '../ui/primitives';

const TONE = {
  paradise: { btn: 'btn-gold', logoH: 'h-[64px]' },
  greens: { btn: 'btn-gold', logoH: 'h-[44px]' },
};

/**
 * Editorial feature row, alternating sides down the page. The photo is the hero: framed by an
 * offset gold outline and a warm gold block, with a deep shadow and a "View project" reveal on
 * hover. The details sit straight on the white page (no card border): a large gold index,
 * logo, line, stats with gold ticks and the two actions.
 */
function ShowcaseCard({ project, index }: { project: Project; index: number }) {
  const tone = TONE[project.slug];
  const p = site.home.projects;
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, '0');
  return (
    <article
      data-reveal={flip ? 'right' : 'left'}
      style={{ '--d': `${index * 0.08}s` } as CSSProperties}
      aria-label={project.name}
      className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
    >
      {/* Image side — highlighted */}
      <div className={cx('relative lg:col-span-7', flip && 'lg:order-2')}>
        {/* warm gold block + offset gold frame behind the photo */}
        <span
          aria-hidden
          className={cx(
            'absolute -bottom-6 top-10 w-[78%] rounded-[32px] bg-navy-100',
            flip ? '-right-6' : '-left-6',
          )}
        />
        <span
          aria-hidden
          className={cx(
            'absolute inset-0 rounded-[30px] border-[1.5px] border-gold-400/80',
            flip ? '-translate-x-4 translate-y-4' : 'translate-x-4 translate-y-4',
          )}
        />
        <Link
          to={project.path}
          aria-label={`${project.name} — view project`}
          className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.22)] ring-1 ring-gold-400/60"
        >
          <Img
            name={project.rowImage}
            alt={`${project.name} entrance`}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-brand group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/0 to-navy-950/10" />
          <span className="absolute left-5 top-5 flex flex-wrap gap-2">
            <ReraChip rera={project.rera} tone="overlay" />
            <StatusChip status={project.status} className="shadow-soft" />
          </span>
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white">
              <MapPin aria-hidden className="h-4 w-4 text-gold-200" strokeWidth={2} />
              {project.location}
            </span>
            <span className="btn-gold inline-flex min-h-[44px] translate-y-2 items-center gap-2 rounded-full px-5 text-[13px] font-semibold uppercase tracking-[0.12em] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              {site.nav.viewProject}
              <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={2} />
            </span>
          </span>
        </Link>
      </div>

      {/* Content side — no border, straight on the page */}
      <div className={cx('relative lg:col-span-5', flip && 'lg:order-1')}>
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="text-gold-grad font-display text-[64px] font-bold leading-none"
          >
            {num}
          </span>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-gold-400 to-transparent" />
        </div>

        <Img
          name={project.logo}
          alt={project.name}
          sizes="220px"
          className={cx('mt-6 w-auto object-contain object-left', tone.logoH)}
        />

        <h3 className="mt-5 font-display text-[clamp(28px,2.6vw,36px)] font-bold leading-[1.1] text-navy-900">
          {project.cardLine}.
        </h3>

        <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-6">
          {project.tiles.map((tile) => (
            <div key={tile.label} className="relative pl-4">
              <span
                aria-hidden
                className="absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-gold-400"
              />
              <dt className="font-display text-[26px] font-bold leading-tight text-gold-ink">
                {tile.value}
              </dt>
              <dd className="mt-0.5 text-[13px] leading-snug text-ink-500">{tile.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            to={project.path}
            className={cx(
              'group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-[14px] font-semibold uppercase tracking-[0.1em] hover:-translate-y-0.5',
              tone.btn,
            )}
          >
            {p.explore} {project.short}
            <ArrowRight
              aria-hidden
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              strokeWidth={2}
            />
          </Link>
          <a
            href="#visit"
            className="btn-gold-outline inline-flex min-h-[48px] items-center rounded-full px-6 text-[14px] font-semibold uppercase tracking-[0.1em]"
          >
            {p.book}
          </a>
        </div>
      </div>
    </article>
  );
}

/**
 * Phones: a compact photo card, two side by side — gate image, project name and a gold
 * "View more" pill. The whole card is one link to the project page.
 */
function CompactCard({ project, index }: { project: Project; index: number }) {
  const p = site.home.projects;
  return (
    <Link
      to={project.path}
      data-reveal
      style={{ '--d': `${index * 0.08}s` } as CSSProperties}
      className="group relative block aspect-[3/4] overflow-hidden rounded-[22px] bg-navy-950 shadow-gold ring-1 ring-gold-400/60"
    >
      <Img
        name={project.rowImage}
        alt=""
        sizes="50vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-active:scale-105"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-navy-950/5"
      />
      <span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-2 pb-4 text-center">
        <span className="font-display text-[19px] font-bold uppercase leading-[1.1] tracking-[0.04em] text-white [text-shadow:0_2px_10px_rgb(0_0_0/0.4)]">
          {project.name}
        </span>
        <span className="btn-gold inline-flex min-h-[38px] items-center rounded-full px-5 text-[12px] font-semibold uppercase tracking-[0.08em]">
          {p.viewMore}
        </span>
      </span>
    </Link>
  );
}

/**
 * "Stop renting dreams. Start owning one." — large editorial project cards (tablet/desktop).
 * Phones get a short gold "Our projects" heading and two compact cards side by side.
 */
export function ProjectsShowcase() {
  const p = site.home.projects;
  return (
    <FxScope>
      <section
        id="projects"
        aria-labelledby="projects-title"
        data-section="projects"
        className="section-pad border-t border-line bg-white"
      >
        <div className="container-content">
          <div data-reveal className="max-w-[820px] text-left md:mx-auto md:text-center">
            <p className="eyebrow hidden md:block">{p.eyebrow}</p>
            <h2
              id="projects-title"
              className="font-display font-bold md:mt-4 md:text-balance md:text-[clamp(34px,4.6vw,60px)] md:leading-[1.04] md:text-navy-900"
            >
              {/* phones: NRC-style short gold title on two lines */}
              <span className="text-gold-grad block text-[44px] uppercase leading-[1.08] tracking-[0.04em] md:hidden">
                {p.titleShort.split(' ').map((w) => (
                  <span key={w} className="block">
                    {w}
                  </span>
                ))}
              </span>
              <span className="hidden md:inline">
                {p.h2a} <span className="text-gold-grad font-serif font-bold">{p.h2b}</span>
              </span>
            </h2>
            <p className="mx-auto mt-5 hidden max-w-[56ch] text-[17px] leading-relaxed md:block">
              {p.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 md:hidden">
            {projectList.map((project, i) => (
              <CompactCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <div className="mt-16 hidden flex-col gap-20 md:flex lg:gap-28">
            {projectList.map((project, i) => (
              <ShowcaseCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[80ch] text-center text-xs text-ink-500">
            {site.proofNote}
          </p>
        </div>
      </section>
    </FxScope>
  );
}
