interface TechBadgeProps {
  technology: string;
}

export default function TechBadge({
  technology,
}: TechBadgeProps) {
  return (
    <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm font-medium text-[var(--secondary)]">
      {technology}
    </span>
  );
}