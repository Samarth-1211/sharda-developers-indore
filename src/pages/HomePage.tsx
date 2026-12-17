import { Seo } from '../components/seo/Seo';
import { AboutBand } from '../components/home/AboutBand';
import { ProjectsShowcase } from '../components/home/ProjectsShowcase';
import { AmenityArc } from '../components/home/AmenityArc';
import { FilmReel } from '../components/home/FilmReel';
import { LocationSection } from '../components/home/LocationSection';
import { Faq, Testimonials } from '../components/home/Extras';
import { VisitSection } from '../components/form/VisitSection';
import { Deferred } from '../components/layout/Deferred';
import { GoldBand, Pillars, TrustSilk } from '../components/home/Luxe';

/**
 * Home: hero (the Sharda Developers story on a gold plotting sheet) → projects → gold band + diamond row → life (amenity
 * arc) → films → silk trust cards → location → visit (pencil sketches + "Free visit" ribbon).
 */
export function HomePage() {
  return (
    <>
      <Seo
        title="Sharda Developers, Indore · RERA-approved residential colonies"
        description="Sharda Paradise (Navdapanth) and Sharda Greens (Betma): RERA-registered colonies on the Indore–Ahmedabad Highway. Book a free site visit."
        path="/"
        image="/og-home.jpg"
      />
      <AboutBand />
      <Deferred>
        <ProjectsShowcase />
      </Deferred>
      <Deferred>
        <GoldBand />
        <Pillars />
      </Deferred>
      <Deferred>
        <AmenityArc />
      </Deferred>
      <Deferred>
        <FilmReel />
      </Deferred>
      <Deferred>
        <TrustSilk />
      </Deferred>
      <Deferred>
        <LocationSection />
      </Deferred>
      <Deferred>
        <Testimonials />
        <Faq />
      </Deferred>
      <Deferred>
        <VisitSection />
      </Deferred>
    </>
  );
}
