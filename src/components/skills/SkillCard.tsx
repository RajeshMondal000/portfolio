
import type { IconType } from "react-icons";

interface SkillCardProps {
  name: string;
  icon: IconType;
  level?: string;
}

export default function SkillCard({
  name,
  icon: Icon,
  level,
}: SkillCardProps) {
  return (
    <div className="flex h-32 w-32 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(34,211,238,.25)] sm:h-40 sm:w-44 sm:gap-3 sm:p-6">
      <Icon
        size={30}
        className="shrink-0 text-cyan-400 sm:h-[38px] sm:w-[38px]"
      />

      <div className="flex flex-col items-center justify-center">
        <h4 className="text-sm font-semibold text-white sm:text-base">
          {name}
        </h4>

        {level && (
          <p className="mt-1 text-xs text-[var(--muted)]">
            {level}
          </p>
        )}
      </div>
    </div>
  );
}
