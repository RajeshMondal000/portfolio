// ============================================================================
// Imports
// ============================================================================

import Container from "../ui/Container";

import ProjectCard from "./ProjectCard";

import { featuredProjects } from "../../data/projects";

// ============================================================================
// Component
// ============================================================================

export default function FeaturedProjects() {
  return (
    <section className="py-24">
      <Container>

        {/* Heading */}

        <div className="mb-14 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">
            Projects
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            Featured Projects
          </h2>

          <p className="mt-4 text-[var(--muted)]">
            A few projects I've enjoyed building.
          </p>

        </div>

        {/* Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              github={project.github}
              demo={project.demo}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}