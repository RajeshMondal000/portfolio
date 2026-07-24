// ============================================================================
// Types
// ============================================================================

interface SkillCardProps {
  name: string;
  level: string;
  icon: string;
}

// ============================================================================
// Component
// ============================================================================

export default function SkillCard({
  name,
  level,
  icon,
}: SkillCardProps) {
  return (
    <article className="rounded-2xl border border-[var(--border)] p-6 text-center transition-all duration-300 hover:-translate-y-1">

      {/* Icon */}

      <div className="mb-4 text-5xl">
        {icon}
      </div>

      {/* Skill Name */}

      <h3 className="text-xl font-semibold">
        {name}
      </h3>

      {/* Skill Level */}

      <p className="mt-2 text-sm text-[var(--muted)]">
        {level}
      </p>

    </article>
  );
}