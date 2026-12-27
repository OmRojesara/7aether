export default function Cta({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} aria-label={label} className="cta">
      <i>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </i>
      <span data-label={label}>{label}</span>
    </a>
  );
}
