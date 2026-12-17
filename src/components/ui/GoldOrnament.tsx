import { cx } from '../../lib/cx';

/** Gold rule — diamond — gold rule. Decorative. */
export function GoldDivider({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('flex items-center justify-center gap-3', className)}>
      <span className="gold-rule h-px w-16 sm:w-24" />
      <svg viewBox="0 0 24 12" className="h-3 w-6 text-gold-400" fill="none">
        <path d="M12 1 17 6 12 11 7 6Z" fill="currentColor" />
        <path d="M2 6h3M19 6h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="gold-rule h-px w-16 sm:w-24" />
    </span>
  );
}

/**
 * Original gold line drawing of a Sharda colony entrance: gate pillars with lanterns,
 * an arch, garden trees and two plotted homes on a road. Stroke only, decorative.
 * `flip` mirrors it for the right-hand side.
 */
export function GoldLineArt({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 360 224"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('pointer-events-none text-gold-400', flip && '-scale-x-100', className)}
    >
      {/* road */}
      <path d="M0 210h360" />
      <path d="M0 217h360" strokeDasharray="10 8" opacity=".6" />

      {/* gate pillar, left */}
      <rect x="14" y="74" width="30" height="136" />
      <path d="M8 74h42M11 66h36M14 66l4-6h22l4 6" />
      <path d="M20 96h18M20 186h18M20 100v82M38 100v82" opacity=".7" />
      <rect x="23" y="38" width="12" height="18" rx="2" />
      <path d="M29 30v8M21 56h16" />
      <path d="M29 43v8" opacity=".7" />

      {/* gate pillar, right */}
      <rect x="182" y="74" width="30" height="136" />
      <path d="M176 74h42M179 66h36M182 66l4-6h22l4 6" />
      <path d="M188 96h18M188 186h18M188 100v82M206 100v82" opacity=".7" />
      <rect x="191" y="38" width="12" height="18" rx="2" />
      <path d="M197 30v8M189 56h16" />
      <path d="M197 43v8" opacity=".7" />

      {/* arch with a little crest */}
      <path d="M44 96Q113 44 182 96" />
      <path d="M44 108Q113 58 182 108" opacity=".7" />
      <path d="M113 58v-8M107 46l6-8 6 8-6 5Z" />

      {/* garden trees inside the gate */}
      <path d="M80 210v-38" />
      <circle cx="80" cy="152" r="22" />
      <path d="M68 150q12-12 24 0" opacity=".6" />
      <path d="M146 210v-30" />
      <circle cx="146" cy="164" r="17" />
      <path d="M137 163q9-9 18 0" opacity=".6" />
      <path d="M108 210c0-10 10-10 10 0" opacity=".7" />

      {/* home 1 */}
      <path d="M226 146l37-34 37 34" />
      <path d="M233 140v70h60v-70" />
      <rect x="255" y="178" width="16" height="32" />
      <rect x="240" y="152" width="13" height="13" />
      <rect x="273" y="152" width="13" height="13" />
      <path d="M246.5 152v13M240 158.5h13M279.5 152v13M273 158.5h13" opacity=".6" />

      {/* home 2 */}
      <path d="M302 166l26-24 26 24" />
      <path d="M307 161v49h42v-49" />
      <rect x="322" y="186" width="12" height="24" />
      <rect x="312" y="172" width="9" height="9" />
      <rect x="336" y="172" width="9" height="9" />

      {/* lamp post */}
      <path d="M222 210v-56M222 154h-7" />
      <path d="M212 154h6l-1 6h-4Z" />
    </svg>
  );
}
