import { useProjects } from "../../hooks/useProjects";

import {
  Container,
  SectionHeader,
} from "../../components/ui";

import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const {
    projects,
    isLoading,
    error,
  } = useProjects();

  if (isLoading) {
    return (
      <Container>
        Loading projects...
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        {error}
      </Container>
    );
  }

  return (
    <section>
      <Container>
        <SectionHeader
          badge="ALL PROJECTS"
          title="Project Collection"
          description="Every repository in my GitHub profile."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.githubRepo}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}