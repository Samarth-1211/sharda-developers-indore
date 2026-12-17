import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { CSSProperties } from 'react';
import { lines, site } from '../../content/site';

/*
 * Decorative "luxe" sections, all original CSS/SVG (styles: luxe.css):
 *  - GoldBand: brushed-gold strip with the brand line.
 *  - Pillars: five gold line-art diamonds with sparkle rays.
 *  - TrustSilk: white-and-gold silk ribbons + a glowing curve behind three glass cards.
 */

/** Full-width brushed-gold band carrying the brand line. */
export function GoldBand() {
  return (
    <section aria-label="Our promise" className="lx-band">
      <span aria-hidden="true" className="lx-band__sheen" />
      <p className="lx-band__text">{lines.brandLine.en}</p>
    </section>
  );
}

/** Gold line-art diamond with rays above it (original artwork). */
function Diamond() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" className="lx-diamond">
      <g className="lx-diamond__rays">
        {[-60, -40, -20, 0, 20, 40, 60].map((a) => (
          <path key={a} d="M40 6 V0" transform={`rotate(${a} 40 30)`} />
        ))}
      </g>
      <g className="lx-diamond__gem">
        <path d="M18 30 L28 20 H52 L62 30 L40 64 Z" />
        <path d="M18 30 H62 M28 20 L34 30 L40 20 L46 30 L52 20 M34 30 L40 64 L46 30" />
      </g>
    </svg>
  );
}

/** Row of five diamonds with what Sharda stands for. Tablet/desktop only (hidden on phones). */
export function Pillars() {
  const p = site.home.pillars;
  return (
    <section aria-labelledby="pillars-title" className="lx-pillars max-md:hidden">
      <h2 id="pillars-title" className="lx-pillars__title">
        {p.title}
      </h2>
      <ul className="lx-pillars__list">
        {p.items.map((label, i) => (
          <li
            key={label}
            data-reveal
            style={{ '--d': `${i * 0.08}s` } as CSSProperties}
            className="lx-pillars__item"
          >
            <Diamond />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** White-and-gold silk ribbons with a glowing curve (original SVG). */
function Silk() {
  return (
    <svg
      className="lx-silk"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="lx-ribbon-a" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="lx-s1" />
          <stop offset="0.45" className="lx-s2" />
          <stop offset="0.75" className="lx-s3" />
          <stop offset="1" className="lx-s4" />
        </linearGradient>
        <linearGradient id="lx-ribbon-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="lx-s5" />
          <stop offset="0.5" className="lx-s6" />
          <stop offset="1" className="lx-s7" />
        </linearGradient>
        <linearGradient id="lx-glow" x1="0" x2="1">
          <stop offset="0" className="lx-s8" />
          <stop offset="0.5" className="lx-s9" />
          <stop offset="1" className="lx-s10" />
        </linearGradient>
        <filter id="lx-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="lx-blur" x="-10%" y="-40%" width="120%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {/* broad silk ribbons sweeping up to the right */}
      <path
        filter="url(#lx-soft)"
        fill="url(#lx-ribbon-b)"
        d="M0 600 C380 560 720 520 980 400 C1180 300 1320 150 1440 40 L1440 230 C1300 330 1160 430 960 500 C700 590 360 620 0 640 Z"
      />
      <path
        fill="url(#lx-ribbon-a)"
        d="M0 560 C420 540 760 470 1010 340 C1190 245 1310 120 1400 0 L1440 0 L1440 90 C1330 220 1190 340 1010 420 C760 530 420 580 0 600 Z"
      />
      <path
        fill="url(#lx-ribbon-b)"
        opacity="0.7"
        d="M0 470 C380 470 700 420 940 300 C1120 210 1250 100 1330 0 L1390 0 C1300 130 1160 250 980 340 C730 460 400 500 0 500 Z"
      />
      {/* fine highlight threads */}
      <g className="lx-thread lx-thread--light">
        <path d="M0 575 C420 555 760 488 1010 360 C1190 262 1312 135 1410 0" />
        <path d="M0 488 C380 486 700 436 946 318 C1124 226 1256 112 1350 0" />
      </g>
      <g className="lx-thread lx-thread--gold">
        <path d="M0 610 C400 590 740 540 990 430 C1190 340 1330 220 1440 120" />
        <path d="M0 520 C400 515 730 460 970 345 C1150 255 1280 140 1370 0" />
      </g>
      {/* glowing curve (image-2 style) */}
      <path
        filter="url(#lx-blur)"
        fill="none"
        stroke="url(#lx-glow)"
        strokeWidth="10"
        d="M40 360 C360 420 560 560 760 560 C980 560 1180 360 1420 200"
      />
      <path
        fill="none"
        stroke="url(#lx-glow)"
        strokeWidth="2"
        d="M40 360 C360 420 560 560 760 560 C980 560 1180 360 1420 200"
      />
    </svg>
  );
}

/** Silk background + three glass cards with real project facts. */
export function TrustSilk() {
  const t = site.home.trust;
  const [a, b, c] = t.cards;
  return (
    <section aria-labelledby="trust-title" className="lx-trust">
      <Silk />
      <div className="lx-trust__inner">
        <p className="lx-trust__pill">{t.eyebrow}</p>
        <h2 id="trust-title" className="lx-trust__title">
          {lines.trust.en}
        </h2>
        <p className="lx-trust__sub">{lines.legacy.en}</p>
        <a href="#visit" className="lx-trust__cta">
          {t.book}
          <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
        </a>

        <ul className="lx-trust__cards">
          <li data-reveal className="lx-card">
            <span className="lx-card__big">{a?.big}</span>
            <p>{a?.text}</p>
          </li>
          <li data-reveal style={{ '--d': '0.08s' } as CSSProperties} className="lx-card">
            <span className="lx-card__head">
              <span className="lx-card__icon">
                <ShieldCheck aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              </span>
              {b?.title}
            </span>
            <p>{b?.text}</p>
          </li>
          <li data-reveal style={{ '--d': '0.16s' } as CSSProperties} className="lx-card">
            <span className="lx-card__big">{c?.big}</span>
            <p>{c?.text}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
