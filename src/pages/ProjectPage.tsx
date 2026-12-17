import { useEffect } from 'react';
import type { ProjectSlug } from '../config';
import { projects } from '../content/projects';
import { track } from '../lib/analytics';
import { Seo } from '../components/seo/Seo';
import { Deferred } from '../components/layout/Deferred';
import { EnquiryProvider } from '../components/project/landing/Enquiry';
import {
  LandingAmenities,
  LandingConnectivity,
  LandingHero,
  LandingIntro,
  LandingMap,
  LandingPhotoBand,
  LandingPropertyNav,
} from '../components/project/landing/LandingSections';

/**
 * Project landing page, top to bottom:
 * hero banner → intro (picture, text, leaf bullets, brochure) → amenities →
 * location & connectivity → live view of the site → gallery → map → property nav.
 * Enquiries open in a popup (side tab, brochure button, any #visit link).
 */
export function ProjectPage({ slug }: { slug: ProjectSlug }) {
  const project = projects[slug];
  const { landing } = project;

  useEffect(() => {
    track('view_project', { project: slug, content_name: project.name });
  }, [slug, project.name]);

  const residenceLd = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: project.name,
    description: project.heroBody,
    address: {
      '@type': 'PostalAddress',
      addressLocality: project.location,
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    additionalProperty: { '@type': 'PropertyValue', name: 'RERA No.', value: project.rera },
  };

  return (
    <div className={`pl pl--${slug}`}>
      <Seo
        title={project.seo.title}
        description={project.seo.description}
        path={project.path}
        image={project.seo.og}
        jsonLd={[residenceLd]}
      />
      <EnquiryProvider slug={slug}>
        <LandingHero project={project} />
        {/* Everything after the hero slides up over it like a curtain. */}
        <div className="pl-curtain">
          <LandingIntro project={project} />
          <Deferred>
            <LandingAmenities project={project} />
          </Deferred>
          <Deferred>
            <LandingConnectivity project={project} />
          </Deferred>
          <Deferred>
            {landing.liveView && (
              <LandingPhotoBand
                id="live-view"
                title="Live View Of Our Project"
                photos={landing.liveView}
                filled
              />
            )}
            <LandingPhotoBand id="gallery" title="Gallery" photos={project.gallery} />
          </Deferred>
          <Deferred>
            <LandingMap project={project} />
            <LandingPropertyNav project={project} />
          </Deferred>
        </div>
      </EnquiryProvider>
    </div>
  );
}
