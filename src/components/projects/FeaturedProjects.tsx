import { Container, SectionHeader } from "../../components/ui";
import type { Project } from "../../types";

import ProjectCard from "./ProjectCard";

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({
  projects,
}: FeaturedProjectsProps) {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="FEATURED"
          title="Featured Projects"
          description="Some of my best work that highlights my expertise in Artificial Intelligence, Full Stack Development, and modern software engineering."
        />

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
