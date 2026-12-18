
import { useState } from "react";
import { Link } from "react-router-dom";
import { Globe } from "lucide-react";

import type { Project } from "../../types";
import TechBadge from "./TechBadge";
import BorderGlow from "../ui/BorderGlow";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [showAllTech, setShowAllTech] = useState(false);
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
      <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-transparent">

        {/* Clickable project content */}

        <Link
          to={"/projects/" + project.slug}
          aria-label={"View details for " + project.title}
          className="group flex flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary)]"
        >
          {/* Thumbnail */}

          <div className="overflow-hidden">
            <img
              src={project.image}
              alt={project.title + " preview"}
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Project information */}

          <div className="flex flex-1 flex-col p-5 sm:p-6">

            {/* Category and featured badge */}

            <div className="mb-4 flex items-center justify-between gap-3">

              <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                {project.category}
              </span>

              {project.featured && (
                <span className="text-xs font-semibold uppercase tracking-wide text-orange-500">
                  Featured
                </span>
              )}

            </div>

            {/* Title */}

            <h3 className="text-xl font-bold transition-colors group-hover:text-[var(--secondary)]">
              {project.title}
            </h3>

            {/* Description */}

            <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
              {project.description}
            </p>

            {/* Technologies */}

            <div className="mt-5 flex flex-wrap gap-2">
              {(showAllTech ? project.technologies : project.technologies.slice(0, 5)).map((technology) => (
                <TechBadge
                  key={technology}
                  technology={technology}
                />
              ))}

              {project.technologies.length > 5 && (
                <button type="button" className="project-tech-more" aria-expanded={showAllTech} onClick={() => setShowAllTech((open) => !open)}>
                  {showAllTech ? "Show less" : `+${project.technologies.length - 5} more`}
                </button>
              )}
            </div>

          </div>
        </Link>

        {/* Card actions */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] p-4 sm:p-5">

          <Link
            to={"/projects/" + project.slug}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--secondary)] transition hover:gap-3"
          >
            View details
          </Link>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Visit live website for " + project.title}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30"
            >
              <Globe size={16} aria-hidden="true" />

              Live Website
            </a>
          )}

        </div>
      </article>
    </BorderGlow>
  );
}
