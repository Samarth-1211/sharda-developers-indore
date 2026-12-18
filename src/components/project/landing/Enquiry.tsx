import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { ProjectSlug } from '../../../config';
import { images } from '../../../generated/images';
import { SiteVisitForm } from '../../form/SiteVisitForm';
import { EnquiryContext } from './enquiryContext';

const TITLE = 'Please fill the form to book your site visit.';

/**
 * Project-page enquiry popup + the fixed side "Enquire Now" tab.
 * Any link to #visit on the page (header "Contact", mobile "Book a site visit") opens it too.
 */
export function EnquiryProvider({ slug, children }: { slug: ProjectSlug; children: ReactNode }) {
  const [shown, setShown] = useState(false);
  const open = useCallback(() => setShown(true), []);
  const close = useCallback(() => setShown(false), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      const href = a?.getAttribute('href') ?? '';
      if (href === '#visit' || href.endsWith(`${window.location.pathname}#visit`)) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener('click', onClick, true);
    if (window.location.hash === '#visit') open();
    return () => document.removeEventListener('click', onClick, true);
  }, [open]);

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      <button type="button" className="pl-side-enquire" onClick={() => open()}>
        Enquire Now
      </button>
      {shown && <EnquiryPopup slug={slug} onClose={close} />}
    </EnquiryContext.Provider>
  );
}

function EnquiryPopup({ slug, onClose }: { slug: ProjectSlug; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  // Click on the dimmed backdrop (outside the box) closes the popup.
  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    const onDown = (e: MouseEvent) => {
      if (e.target === el) onClose();
    };
    el.addEventListener('mousedown', onDown);
    return () => el.removeEventListener('mousedown', onDown);
  }, [onClose]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = 'hidden';
    box.current?.querySelector<HTMLInputElement>('input')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !box.current) return;
      const f = Array.from(
        box.current.querySelectorAll<HTMLElement>(
          'button, [href], input:not([type=hidden]):not([hidden]), select, textarea',
        ),
      ).filter((el) => !el.closest('[hidden]'));
      const first = f[0];
      const last = f[f.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      html.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [onClose]);

  const logo = images['sharda-developers-logo'];
  return createPortal(
    <div ref={overlay} className="pl-popup">
      <div
        ref={box}
        className="pl-popup__box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pl-popup-title"
      >
        <img
          className="pl-popup__logo"
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt="Sharda Developers"
        />
        <h3 id="pl-popup-title">{TITLE}</h3>
        <SiteVisitForm defaultProject={slug} bare />
        <button type="button" className="pl-popup__close" onClick={onClose} aria-label="Close">
          <X aria-hidden strokeWidth={2.5} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
