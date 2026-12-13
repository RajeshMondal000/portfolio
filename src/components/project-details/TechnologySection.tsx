import type { Project } from "../../types";
import TechBadge from "../projects/TechBadge";

export default function TechnologySection({ project }: { project: Project }) {
  return (
    <section className="space-y-5 border-t border-[var(--border)] pt-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          Built with
        </p>

        <h2 className="mt-2 text-2xl font-bold">Technology stack</h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <TechBadge key={technology} technology={technology} />
        ))}
      </div>
    </section>
  );
}
