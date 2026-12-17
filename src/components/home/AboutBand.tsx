import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { site } from '../../content/site';
import { SitePlanArt, VillasArt } from './AboutArt';

/** Stagger index → animation delay (0.08s apart). */
const at = (i: number) => ({ '--ab-d': `${i * 0.08}s` }) as CSSProperties;

/** Small gold ornament: line · three diamonds · line. */
function Ornament({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <span aria-hidden="true" className={className} style={style}>
      <span className="ab-orn-line" />
      <span className="ab-orn-dia ab-orn-dia--sm" />
      <span className="ab-orn-dia" />
      <span className="ab-orn-dia ab-orn-dia--sm" />
      <span className="ab-orn-line ab-orn-line--out" />
    </span>
  );
}

/**
 * About us — right after the hero, on pure white, drawn like an architect's plotting sheet.
 * A faint gold colony site plan (numbered plots, roads, park, club house and a villa floor
 * plan) sits behind the centred story; villa elevations with plot dimensions stand in the
 * bottom corners. All artwork is original (AboutArt.tsx, AboutBlueprint.tsx). Elements fade
 * up once when the section scrolls into view (styles in about-band.css; off for reduced motion).
 */
export function AboutBand() {
  const a = site.home.about;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add('is-visible');
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" data-section="about" className="ab">
      <SitePlanArt />

      <VillasArt side="left" />
      <VillasArt side="right" />

      <div className="ab__content">
        <p className="ab__label ab-anim" style={at(0)}>
          <span aria-hidden="true" className="ab__label-line" />
          <span aria-hidden="true" className="ab__label-dia" />
          {a.eyebrow}
          <span aria-hidden="true" className="ab__label-dia" />
          <span aria-hidden="true" className="ab__label-line ab__label-line--out" />
        </p>
        <h2 id="about-title" className="ab__title ab-anim" style={at(1)}>
          {a.title}
        </h2>
        <p className="ab__subline ab-anim" style={at(2)}>
          {a.sublineA} <em>{a.sublineB}</em>
        </p>
        <Ornament className="ab__ornament ab-anim" style={at(3)} />
        <p className="ab__body ab-anim" style={at(4)}>
          {a.body}
        </p>
        <Link to="/about-us" className="ab__story ab-anim" style={at(5)}>
          {a.story}
          <ArrowRight aria-hidden="true" className="ab__story-arrow" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
