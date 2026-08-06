import type { Project } from "../../types";

import { Button } from "../../components/ui";
import TechBadge from "./TechBadge";
import BorderGlow from "../ui/BorderGlow";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const fallbackImage =
    project.github &&
    `https://opengraph.githubassets.com/1/${new URL(project.github).pathname.substring(1)}`;

  return (
    <BorderGlow
      className="h-full transition-all duration-300 hover:-translate-y-2 [&::before]:hidden [&::after]:hidden"
      edgeSensitivity={30}
      glowColor="190 95 75"
      backgroundColor="transparent"
      borderRadius={25}
      glowRadius={25}
      glowIntensity={0.7}
      coneSpread={25}
      animated={true}
      fillOpacity={0}
      colors={[
        "#025a68",
        "#0d64f0",
        "#033c57",
      ]}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-transparent">
        {/* Project Image */}
        <img
          src={project.image || fallbackImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="aspect-video w-full object-cover"
          onError={(e) => {
            if (fallbackImage) {
              e.currentTarget.src = fallbackImage;
            }
          }}
        />

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          {/* Main Content */}
          <div className="space-y-6">
            {/* Category & Featured */}
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                {project.category}
              </span>

              {project.featured && (
                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-600">
                  Featured
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold">
              {project.title}
            </h3>

            {/* Description */}
            <p className="leading-7 text-[var(--muted)]">
              {project.description}
            </p>

            {/* Highlights */}
            {project.highlights?.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            {/* Technologies */}
            {project.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechBadge
                    key={tech}
                    technology={tech}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer - Pinned to Bottom */}
          <div className="mt-8 flex items-center justify-between pt-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${project.status === "Completed"
                ? "bg-green-500/10 text-green-600"
                : "bg-orange-500/10 text-orange-600"
                }`}
            >
              {project.status}
            </span>

            <div className="flex gap-3">
              {project.github?.trim() && (
                <Button
                  href={project.github}
                  variant="secondary"
                  newTab
                >
                  GitHub
                </Button>
              )}

              {project.demo?.trim() && (
                <Button
                  href={project.demo}
                  newTab
                >
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        </div>
      </article>
    </BorderGlow>
  );
}