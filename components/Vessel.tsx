// Temporary artwork until real product photos are uploaded.
export default function Vessel({ tone = "#F5EFE6", className = "" }: { tone?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <path fill={tone} d="M40 8h20l-3 24c24 8 37 30 35 56-2 30-18 46-42 46S10 118 8 88c-2-26 11-48 35-56z" />
    </svg>
  );
}
