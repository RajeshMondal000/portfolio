import { useProjects } from "../../hooks/useProjects";
import { Container } from "../ui";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const { projects } = useProjects();

  return (
    <Container>
      <div className="fcm-grid project-scanner-stage--mobile grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Container>
  );
}
