type BrandEmblemProps = {
  className?: string;
};

export function BrandEmblem({ className = "h-12 w-12" }: BrandEmblemProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="feedback-brand-gradient" x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="var(--theme-accent-soft)" />
        <stop offset="1" stopColor="var(--color-brand-dark)" />
        </linearGradient>
      </defs>
      <path d="M24 42S7.8 31.6 7.8 19.3a8.2 8.2 0 0 1 14.7-5l1.5 2 1.5-2a8.2 8.2 0 0 1 14.7 5C40.2 31.6 24 42 24 42Z" fill="url(#feedback-brand-gradient)" />
      <path d="M17.4 12.3a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2ZM30.6 12.3a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z" fill="url(#feedback-brand-gradient)" />
      <path d="M24 34.6s-7.3-4.7-7.3-10.2a3.7 3.7 0 0 1 6.6-2.3l.7 1 .7-1a3.7 3.7 0 0 1 6.6 2.3C31.3 29.9 24 34.6 24 34.6Z" fill="white" />
    </svg>
  );
}
