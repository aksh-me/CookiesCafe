type Props = { className?: string };

/** The brand mark: a cookie with a bite taken out of it. */
export default function BiteMark({ className = "h-3 w-3" }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <defs>
        <mask id="bite">
          <rect width="24" height="24" fill="white" />
          <circle cx="19.5" cy="4.5" r="6" fill="black" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" mask="url(#bite)" />
      <circle cx="9" cy="10" r="1.4" fill="var(--color-cream)" opacity="0.55" />
      <circle cx="13.5" cy="15" r="1.1" fill="var(--color-cream)" opacity="0.55" />
      <circle cx="7.5" cy="15.5" r="0.9" fill="var(--color-cream)" opacity="0.55" />
    </svg>
  );
}
