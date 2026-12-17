import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { config } from '../../config';
import { lines, site } from '../../content/site';
import { projectList } from '../../content/projects';
import { Img } from '../ui/Img';
import { GoldDivider, GoldLineArt } from '../ui/GoldOrnament';

export function Footer() {
  const f = site.footer;
  const headCls = 'text-eyebrow font-semibold uppercase text-gold-ink';
  const linkCls = 'text-ink-600 transition-colors hover:text-navy-950';
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-gold-400/50 bg-white text-ink-600"
      data-section="footer"
    >
      <GoldLineArt
        className="absolute -bottom-2 right-0 hidden w-[380px] opacity-25 lg:block"
        flip
      />
      <GoldDivider className="pt-10" />
      <div className="container-content relative grid gap-12 pb-10 pt-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-block rounded-2xl" aria-label="Sharda Developers — home">
            <Img
              name="sharda-developers-logo"
              alt="Sharda Developers"
              sizes="140px"
              className="h-14 w-auto"
            />
          </Link>
          <p className="punch text-gold-grad mt-6 text-[28px]">{lines.brandLine.en}</p>
        </div>

        <div>
          <h2 className={headCls}>{f.projects}</h2>
          <ul className="mt-5 space-y-4">
            {projectList.map((p) => (
              <li key={p.slug}>
                <Link
                  to={p.path}
                  className={`${linkCls} font-display text-base font-bold text-navy-950`}
                >
                  {p.name}
                </Link>
                <p className="text-sm text-ink-500">
                  {p.location} · {site.status[p.status]}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headCls}>{f.contact}</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            <li>
              <a
                href={config.phone.href}
                className={`${linkCls} inline-flex min-h-[44px] items-center gap-2`}
                data-track="footer"
              >
                <Phone aria-hidden className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
                {config.phone.display}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${config.email}`}
                className={`${linkCls} inline-flex min-h-[44px] items-center gap-2 break-all`}
              >
                <Mail aria-hidden className="h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} />
                {config.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin aria-hidden className="h-4 w-4 text-gold-ink" strokeWidth={1.75} />
              {/* TODO: client to supply the office address. */}
              {site.company.address ?? `${site.company.city}, ${site.company.region}`}
            </li>
          </ul>
        </div>

        <div>
          <h2 className={headCls}>{f.rera}</h2>
          <ul className="mt-5 space-y-4 text-[15px]">
            {projectList.map((p) => (
              <li key={p.slug}>
                <span className="block text-navy-950">{p.name}</span>
                <span className="text-sm text-ink-500">RERA No. {p.rera}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-content relative border-t border-gold-400/40 py-8">
        <p className="max-w-[90ch] text-xs leading-relaxed text-ink-500">
          <span className="font-semibold text-ink-600">{f.disclaimerTitle}: </span>
          {f.disclaimer}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-500">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.company.name},{' '}
            {site.company.city}. {f.rights}
          </p>
          <span className="flex items-center gap-5">
            <Link
              to="/about-us"
              className="inline-flex min-h-[44px] items-center text-ink-600 underline-offset-4 hover:text-navy-950 hover:underline"
            >
              {f.about}
            </Link>
            <Link
              to="/privacy-policy"
              className="inline-flex min-h-[44px] items-center text-ink-600 underline-offset-4 hover:text-navy-950 hover:underline"
            >
              {f.privacy}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
