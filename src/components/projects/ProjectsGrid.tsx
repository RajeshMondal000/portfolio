import { projects } from "../../data/projects";

import { Container, SectionHeader } from "../../components/ui";

import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ALL PROJECTS"
          title="Project Collection"
          description="Explore a collection of projects spanning Artificial Intelligence, Machine Learning, Computer Vision, Full Stack Development, and Cloud technologies."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project as any}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}