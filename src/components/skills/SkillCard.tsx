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
    <div
      className="
        flex
        h-40
        w-44
        shrink-0
        flex-col
        items-center
        justify-between
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-6
        text-center
        transition-all
        duration-300
        hover:border-cyan-400
        hover:bg-cyan-500/5
        hover:shadow-[0_0_20px_rgba(34,211,238,.25)]
      "
    >
      {/* Icon centered */}
      <div className="flex flex-1 items-center justify-center">
        <Icon
          size={38}
          className="text-cyan-400"
        />
      </div>

      {/* Label centered */}
      <div className="flex flex-col items-center justify-center">
        <h4 className="font-semibold text-white text-base">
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