import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "../../types";
import TechBadge from "./TechBadge";
import BorderGlow from "../ui/BorderGlow";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <BorderGlow
      className="h-full transition-all duration-300 hover:-translate-y-1 [&::before]:hidden [&::after]:hidden"
      edgeSensitivity={30}
      glowColor="190 95 75"
      backgroundColor="transparent"
      borderRadius={25}
      glowRadius={25}
      glowIntensity={0.7}
      coneSpread={25}
      animated={true}
      fillOpacity={0}
      colors={["#025a68", "#0d64f0", "#033c57"]}
    >
      <Link
        to={"/projects/" + project.slug}
        aria-label={"View details for " + project.title}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
      >
        <div className="overflow-hidden">
          <img
            src={project.image}
            alt={project.title + " preview"}
            loading="lazy"
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <article className="flex flex-1 flex-col p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
              {project.category}
            </span>
            {project.featured && (
              <span className="text-xs font-semibold uppercase tracking-wide text-yellow-500">
                Featured
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold transition-colors group-hover:text-[var(--secondary)]">
            {project.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((technology) => (
              <TechBadge key={technology} technology={technology} />
            ))}
            {project.technologies.length > 5 && (
              <span className="self-center text-xs text-[var(--muted)]">
                +{project.technologies.length - 5} more
              </span>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
            <span className="text-sm font-medium text-[var(--secondary)]">
              Explore project
            </span>
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="text-[var(--secondary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </article>
      </Link>
    </BorderGlow>
  );
}
