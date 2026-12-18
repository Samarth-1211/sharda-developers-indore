import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import type { Project } from '../../../content/projects';
import { track } from '../../../lib/analytics';

/**
 * "Download brochure": a plain download link to the project's PDF (no form). The browser saves
 * the file straight away; a short "Brochure downloaded" note confirms it.
 */
export function BrochureButton({
  project,
  className,
  children,
}: {
  project: Project;
  className: string;
  children: ReactNode;
}) {
  const [clickedAt, setClickedAt] = useState(0);

  useEffect(() => {
    if (!clickedAt) return;
    const t = window.setTimeout(() => setClickedAt(0), 3500);
    return () => window.clearTimeout(t);
  }, [clickedAt]);

  return (
    <>
      <a
        href={project.brochure.href}
        download={project.brochure.file}
        className={className}
        onClick={() => {
          setClickedAt(Date.now());
          track('download_brochure', { project: project.slug });
        }}
      >
        {children}
      </a>
      {clickedAt > 0 &&
        createPortal(
          <div role="status" className="pl-toast">
            <Check aria-hidden strokeWidth={2.5} />
            Brochure downloaded
          </div>,
          document.body,
        )}
    </>
  );
}
