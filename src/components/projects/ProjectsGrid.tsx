import { useProjects } from "../../hooks/useProjects";
import { Container } from "../../components/ui";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const { projects, isLoading, error } = useProjects();

  const statusMessage = isLoading ? "Loading projects..." : error;

  return (
    <Container>
      {statusMessage ? (
        <p
          role={error ? "alert" : undefined}
          className="text-center text-[var(--muted)]"
        >
          {statusMessage}
        </p>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </Container>
  );
}