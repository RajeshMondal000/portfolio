import type { Project } from "../../types";

export default function ProjectCover({ project }: { project: Project }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#020817] p-2 sm:p-3">
      <img
        src={project.image}
        alt={`${project.title} application preview`}
        className="mx-auto block h-auto max-h-[78vh] w-full rounded-xl object-contain"
      />
    </figure>
  );
}
