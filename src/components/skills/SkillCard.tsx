// ============================================================================
// Types
// ============================================================================

import type { IconType } from "react-icons";

interface SkillCardProps {
  name: string;
  level: string;
  icon: IconType;
}

// ============================================================================
// Component
// ============================================================================

export default function SkillCard({
  name,
  level,
  icon: Icon,
}: SkillCardProps) {
  return (
    <article className="rounded-2xl border border-[var(--border)] p-6 transition-all duration-300 hover:-translate-y-2">

      <Icon
        size={48}
        className="mx-auto mb-4 text-[var(--secondary)]"
      />

      <h3 className="text-xl font-semibold">
        {name}
      </h3>

      <p className="mt-2 text-sm text-[var(--muted)]">
        {level}
      </p>

    </article>
  );
}
