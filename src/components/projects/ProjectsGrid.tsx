import type { Project } from "../../types";

import { Container, SectionHeader } from "../../components/ui";

import ProjectCard from "./ProjectCard";

interface ProjectsGridProps {
  projects: Project[];
  isLoading?: boolean;
  error?: string | null;
}

export default function ProjectsGrid({
  projects,
  isLoading = false,
  error = null,
}: ProjectsGridProps) {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ALL PROJECTS"
          title="Project Collection"
          description="Explore a collection of projects spanning Artificial Intelligence, Machine Learning, Computer Vision, Full Stack Development, and Cloud technologies."
        />

        {error && (
          <p className="mb-6 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-700">
            GitHub sync is unavailable right now, so the portfolio is showing the local fallback projects.
          </p>
        )}

        {isLoading && !error && (
          <p className="mb-6 text-sm text-[var(--muted)]">
            Loading projects from GitHub...
          </p>
        )}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
