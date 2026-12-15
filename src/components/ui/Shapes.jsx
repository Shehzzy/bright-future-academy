/** Decorative geometric shapes used across the site. All aria-hidden. */

export function Squiggle({ className = '' }) {
  return (
    <svg viewBox="0 0 120 24" fill="none" className={className} aria-hidden="true">
      <path d="M2 12c10-12 18-12 28 0s18 12 28 0 18-12 28 0 18 12 28 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Ring({ className = '' }) {
  return <span aria-hidden="true" className={`block rounded-full border-[10px] border-current ${className}`} />;
}

export function DotGrid({ className = '' }) {
  return <span aria-hidden="true" className={`dot-grid block ${className}`} />;
}

export function Triangle({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 4l16 30H4z" fill="currentColor" />
    </svg>
  );
}

export function Plus({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
