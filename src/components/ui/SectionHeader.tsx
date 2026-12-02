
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
    <div className="mb-9 px-2 text-center sm:mb-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--secondary)] sm:text-sm sm:tracking-widest">
        {badge}
      </p>

      <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:mt-4 sm:text-base sm:leading-7">
          {description}
        </p>
      )}
    </div>
  );
}
