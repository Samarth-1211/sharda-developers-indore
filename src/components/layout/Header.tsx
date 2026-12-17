import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, MapPin, Menu, X } from 'lucide-react';
import { site } from '../../content/site';
import { projectList, type Project } from '../../content/projects';
import { Img } from '../ui/Img';
import { cx } from '../../lib/cx';

/** Smooth-scroll to a section on the current page (works even if the hash is unchanged). */
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const smooth = document.documentElement.classList.contains('motion-ok');
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  history.replaceState(null, '', `#${id}`);
  // Sections below the fold render lazily (content-visibility), so heights can change
  // during the scroll. Once it settles, snap precisely onto the target.
  const settle = () => {
    const top = el.getBoundingClientRect().top;
    const header =
      document.querySelector('[data-section="header"]')?.getBoundingClientRect().height ?? 0;
    if (Math.abs(top - header - 16) > 4) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  };
  let done = false;
  const once = () => {
    if (done) return;
    done = true;
    settle();
    requestAnimationFrame(settle);
  };
  window.addEventListener('scrollend', once, { once: true });
  setTimeout(once, 1400);
  return true;
}

function NavItem({ to, label, className }: { to: string; label: string; className: string }) {
  const { pathname } = useLocation();
  if (to.includes('#')) {
    const [path, id = ''] = to.split('#');
    const samePage =
      !path || (path.replace(/\/$/, '') || '/') === (pathname.replace(/\/$/, '') || '/');
    if (samePage) {
      return (
        <a
          href={`#${id}`}
          className={className}
          onClick={(e) => {
            if (scrollToId(id)) e.preventDefault();
          }}
        >
          {label}
        </a>
      );
    }
    return (
      <Link to={to} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <NavLink to={to} className={className}>
      {label}
    </NavLink>
  );
}

const navLinkCls =
  'whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.14em] text-navy-900 no-underline transition-colors hover:text-gold-ink aria-[current=page]:text-gold-ink';

/** One project in the desktop dropdown: photo, logo, line, place and status. */
function ProjectCard({ p, onPick }: { p: Project; onPick: () => void }) {
  const n = site.nav;
  return (
    <Link
      to={p.path}
      onClick={onPick}
      className="group flex flex-col overflow-hidden rounded-[18px] bg-white no-underline ring-1 ring-line transition duration-300 hover:-translate-y-0.5 hover:shadow-gold hover:ring-gold-400/70"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-navy-100">
        <Img
          name={p.rowImage}
          alt=""
          sizes="280px"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
        <span
          className={cx(
            'absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em]',
            p.status === 'ongoing' ? 'btn-gold' : 'bg-white/90 text-navy-900',
          )}
        >
          {n.status[p.status]}
        </span>
        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 text-[12px] font-medium text-white">
          <MapPin aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
          {p.location}
        </span>
      </span>
      <span className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-3.5">
        <Img
          name={p.logo}
          alt={p.name}
          sizes="140px"
          className="h-9 w-auto self-start object-contain"
        />
        <span className="font-serif text-[18px] font-bold leading-snug text-gold-ink">
          {p.cardLine}
        </span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-navy-900 transition-colors group-hover:text-gold-ink">
          {n.viewProject}
          <ArrowRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </span>
    </Link>
  );
}

/** Desktop "Projects" button with a two-card dropdown (click / Enter to open; Esc or outside click closes). */
function ProjectsMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLLIElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const current = projectList.some((p) => pathname.startsWith(p.path));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <li
      ref={wrap}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="projects-menu"
        onClick={() => setOpen((o) => !o)}
        className={cx(
          'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition',
          open || current
            ? 'border-gold-400 bg-navy-100 text-gold-ink'
            : 'border-gold-400/50 text-navy-900 hover:border-gold-400 hover:text-gold-ink',
        )}
      >
        {site.nav.projects}
        <ChevronDown
          aria-hidden
          className={cx('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
          strokeWidth={2}
        />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id="projects-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute right-0 top-[calc(100%+14px)] w-[600px] rounded-[24px] border border-gold-400/40 bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.14)]"
          >
            <span
              aria-hidden
              className="absolute -top-[7px] right-12 h-3 w-3 rotate-45 border-l border-t border-gold-400/40 bg-white"
            />
            <ul className="grid grid-cols-2 gap-3">
              {projectList.map((p) => (
                <li key={p.slug} className="flex">
                  <ProjectCard p={p} onPick={() => setOpen(false)} />
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/**
 * Site header (approved design): translucent white with an 8px backdrop blur.
 * Desktop (≥ 1024px): 81px tall, logo · About us · a "Projects" button whose dropdown shows
 * both projects as cards. No phone number or booking button here.
 * Phones/tablets: a flat full-width white bar (74px): logo · gold square menu button; the menu
 * opens as a full-width panel. Calling and booking stay one tap away in the bottom action bar.
 * Desktop turns solid white once the page scrolls, for legibility over content.
 */
export function Header({ isProject }: { isProject: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = site.nav.links;

  return (
    <header
      data-section="header"
      className={cx(
        'sticky top-0 z-40 h-[74px] border-b bg-white transition-[background-color,box-shadow,border-color] duration-200 lg:h-[81px] lg:backdrop-blur-[8px]',
        scrolled || open
          ? 'border-gold-400/40 shadow-[0_6px_18px_rgba(0,0,0,0.06)] lg:bg-white/[.94] lg:shadow-none'
          : 'border-gold-400/25 lg:bg-white/70',
      )}
    >
      <div className="flex h-full items-center justify-between gap-3 px-5 lg:gap-4 lg:px-6 xl:px-16">
        <Link to="/" className="shrink-0 rounded-lg" aria-label="Sharda Developers — home">
          <Img
            name="sharda-developers-logo"
            alt="Sharda Developers"
            sizes="96px"
            priority
            className="h-10 w-auto lg:h-11"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[22px] xl:gap-[30px]">
            {links.map((l) => (
              <li key={l.label}>
                <NavItem to={l.to} label={l.label} className={navLinkCls} />
              </li>
            ))}
            <ProjectsMenu />
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            aria-label={open ? site.nav.close : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="btn-gold grid h-11 w-11 shrink-0 place-items-center rounded-[12px]"
          >
            {open ? (
              <X aria-hidden className="h-6 w-6" strokeWidth={2.2} />
            ) : (
              <Menu aria-hidden className="h-6 w-6" strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="border-t border-gold-400/25 bg-white shadow-[0_14px_34px_rgba(0,0,0,0.12)] lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-line px-5 py-2 [&_a]:flex [&_a]:min-h-[52px] [&_a]:items-center">
              {isProject && (
                <li>
                  <Link to="/" className="gap-2 px-2 text-[15px] font-medium text-ink-600">
                    <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                    {site.nav.allProjects}
                  </Link>
                </li>
              )}
              {links.map((l) => (
                <li key={l.label}>
                  <NavItem
                    to={l.to}
                    label={l.label}
                    className="text-[14px] font-semibold uppercase tracking-[0.14em] text-navy-900 aria-[current=page]:text-gold-ink"
                  />
                </li>
              ))}
              <li className="py-3">
                <p className="pb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                  {site.nav.projects}
                </p>
                <ul className="grid gap-2.5 [&_a]:min-h-0">
                  {projectList.map((p) => (
                    <li key={p.slug}>
                      <Link
                        to={p.path}
                        className="items-center gap-3 rounded-[16px] bg-white p-2 pr-3 ring-1 ring-line aria-[current=page]:ring-gold-400"
                        aria-current={pathname.startsWith(p.path) ? 'page' : undefined}
                      >
                        <Img
                          name={p.rowImage}
                          alt=""
                          sizes="72px"
                          className="h-14 w-[72px] shrink-0 rounded-[11px] object-cover"
                        />
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <Img
                            name={p.logo}
                            alt={p.name}
                            sizes="110px"
                            className="h-7 w-auto self-start object-contain"
                          />
                          <span className="truncate text-[12px] text-ink-500">
                            {p.location} · {site.nav.status[p.status]}
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-gold-ink"
                          strokeWidth={2}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
