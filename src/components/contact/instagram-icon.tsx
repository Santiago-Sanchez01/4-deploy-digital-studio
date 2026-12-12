// Instagram’s camera outline, distinct from the generic camera used by the rest of the site.
export function InstagramIcon({ size = 20, className }: { size?: number; className?: string }) {
  return <svg aria-hidden="true" focusable="false" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="17.3" cy="6.9" r="1.15" fill="currentColor" />
  </svg>;
}
