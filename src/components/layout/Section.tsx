import type { ReactNode } from "react";
import type { SectionId } from "../../constants/sections";

interface SectionProps {
  id?: SectionId;
  label?: string;
  children: ReactNode;
}

/**
 * Wrapper for every home page section after the hero area.
 * It owns the spacing and anchor offset, so section-level animations
 * can later be added here once instead of in every section.
 */
export default function Section({ id, label, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      tabIndex={id ? -1 : undefined}
      className="scroll-mt-14 py-12 outline-none sm:py-20"
    >
      {children}
    </section>
  );
}
