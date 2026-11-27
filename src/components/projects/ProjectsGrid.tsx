import { useProjects } from "../../hooks/useProjects";
import { Container, SectionHeader } from "../../components/ui";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const { projects, isLoading, error } = useProjects();

  if (isLoading) {
    return (
      <Container>
        <p className="text-center text-[var(--muted)]">Loading projects...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <p role="alert" className="text-center text-[var(--muted)]">{error}</p>
      </Container>
    );
  }

  return (
    <section>
      <Container>
        <SectionHeader
          badge="SELECTED WORK"
          title="Project Collection"
          description="A curated collection of AI, machine learning and software projects. Open any project to explore its implementation."
        />

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
