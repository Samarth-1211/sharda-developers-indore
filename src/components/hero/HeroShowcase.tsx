import { site } from '../../content/site';
import { HeroVideoBackground } from './HeroVideo';

/**
 * Home hero — only the client's Sharda Paradise film, full width under the header, with no
 * text over it. Phones/tablets show the whole 16:9 frame; desktop fills the first screen.
 * The heading is kept for search engines and screen readers but not shown.
 */
export function HeroShowcase() {
  const h = site.home.hero;
  return (
    <section
      aria-labelledby="hero-title"
      data-section="hero"
      className="relative aspect-video w-full bg-navy-950 lg:aspect-auto lg:h-[calc(100svh-81px)] lg:min-h-[560px]"
    >
      <h1 id="hero-title" className="sr-only">
        {h.headline.lead} — {h.headline.accent}
      </h1>
      <HeroVideoBackground />
    </section>
  );
}
