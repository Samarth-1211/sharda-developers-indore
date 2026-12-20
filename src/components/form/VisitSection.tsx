import { Mail, MessageCircle, Phone } from 'lucide-react';
import { config } from '../../config';
import { lines, site } from '../../content/site';
import type { ProjectChoice } from '../../lib/lead';
import { FxScope } from '../fx/Effects';
import { Punch, SectionHeading } from '../ui/primitives';
import { SiteVisitForm } from './SiteVisitForm';
import { VisitScene, VisitSketch } from './VisitSketch';

/**
 * "Home, the way it should be." — white section with contact details and the site-visit form,
 * with original pencil-style real-estate sketches in the blank areas (side margins on wide
 * screens, and a small scene under the contact details).
 */
export function VisitSection({
  defaultProject = 'both',
  eyebrow = site.home.visit.eyebrow,
}: {
  defaultProject?: ProjectChoice;
  eyebrow?: string;
}) {
  const c = site.home.visit;
  return (
    <FxScope>
      <section
        id="visit"
        aria-labelledby="visit-title"
        data-section="visit"
        className="relative isolate overflow-hidden border-t border-line bg-white py-section-sm text-ink-600 md:py-section"
      >
        <VisitSketch />
        <div className="container-content relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div data-reveal className="lg:flex lg:flex-col lg:self-stretch">
            <div id="visit-title">
              <SectionHeading eyebrow={eyebrow} a={c.h2a} b={c.h2b} />
            </div>
            <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-ink-600">{c.body}</p>
            <Punch className="mt-5 text-xl text-navy-950">{lines.withYou.en}</Punch>
            <p className="mt-2 text-sm text-ink-500">{lines.weekend.en}</p>

            <div className="mt-9 space-y-4">
              <a
                href={config.phone.href}
                className="group flex items-center gap-4 rounded-2xl p-1 pr-4 transition hover:bg-navy-100"
                data-track="visit"
              >
                <span className="btn-gold grid h-14 w-14 shrink-0 place-items-center rounded-full">
                  <Phone aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-sm text-ink-500">{c.phoneLabel}</span>
                  <span className="block font-sans text-2xl font-bold tracking-tight text-navy-950 sm:text-[28px]">
                    {config.phone.display}
                  </span>
                </span>
              </a>
              <a
                href={config.whatsapp.href(c.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl p-1 pr-4 transition hover:bg-navy-100"
                data-track="visit"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-sm text-ink-500">{c.whatsappLabel}</span>
                  <span className="block font-sans text-2xl font-bold tracking-tight text-navy-950 sm:text-[28px]">
                    {config.phone.display}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-4 rounded-2xl p-1 pr-4 transition hover:bg-navy-100"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-gold-ink ring-1 ring-line">
                  <Mail aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-ink-500">{c.emailLabel}</span>
                  <span className="block break-all text-[17px] font-semibold text-navy-950">
                    {config.email}
                  </span>
                </span>
              </a>
            </div>
            <p className="punch mt-7 text-lg text-navy-950">{lines.callAway.en}</p>
            <div className="mt-auto hidden pt-10 lg:block">
              <VisitScene />
            </div>
          </div>

          <div data-reveal className="relative" style={{ transitionDelay: '0.12s' }}>
            {/* gold corner ribbon */}
            <span aria-hidden="true" className="lx-ribbon">
              <span>{c.ribbon}</span>
            </span>
            <SiteVisitForm defaultProject={defaultProject} />
          </div>
        </div>
      </section>
    </FxScope>
  );
}
