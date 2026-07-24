import { projects } from "../../data/projects";
import { Container, SectionHeader } from "../../components/ui";

import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section>
      <Container>
        <SectionHeader
          badge="FEATURED"
          title="Featured Projects"
          description="Some of my best work that highlights my expertise in Artificial Intelligence, Full Stack Development, and modern software engineering."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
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