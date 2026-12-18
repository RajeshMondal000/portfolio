import type { ReactNode } from "react";

const TONES = {
  violet: { edge: "border-violet-300", box: "border-violet-400/50 shadow-[0_0_30px_-10px_rgba(167,139,250,.7)]" },
  cyan: { edge: "border-cyan-300", box: "border-cyan-400/30 shadow-[0_0_30px_-10px_rgba(34,211,238,.6)]" },
  orange: { edge: "border-orange-400", box: "border-orange-400/40 shadow-[0_0_30px_-10px_rgba(251,146,60,.6)]" },
  blue: { edge: "border-cyan-400", box: "border-cyan-400/40 shadow-[0_0_30px_-10px_rgba(34,211,238,.6)]" },
};
export type Tone = keyof typeof TONES;

/** Glass panel with glowing sci-fi corner brackets. */
export default function HudFrame({
  children,
  tone = "cyan",
  className = "",
  flat = true,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  /** Skip the backdrop blur (default: the panel is 90% opaque, so the blur is barely visible but costly over the animated background). */
  flat?: boolean;
}) {
  const t = TONES[tone];
  const c = `pointer-events-none absolute h-5 w-5 ${t.edge}`;
  return (
    <div className={`relative rounded-xl border bg-[#07101d]/90 ${flat ? "" : "backdrop-blur-md"} ${t.box} ${className}`}>
      <span className={`${c} -left-0.5 -top-0.5 rounded-tl-xl border-l-2 border-t-2`} />
      <span className={`${c} -right-0.5 -top-0.5 rounded-tr-xl border-r-2 border-t-2`} />
      <span className={`${c} -bottom-0.5 -left-0.5 rounded-bl-xl border-b-2 border-l-2`} />
      <span className={`${c} -bottom-0.5 -right-0.5 rounded-br-xl border-b-2 border-r-2`} />
      {children}
    </div>
  );
}
