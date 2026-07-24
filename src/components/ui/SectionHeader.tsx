interface SectionHeaderProps {
  badge: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  badge,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-14 text-center">

      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">
        {badge}
      </p>

      <h2 className="mt-2 text-4xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
          {description}
        </p>
      )}

    </div>
  );
}