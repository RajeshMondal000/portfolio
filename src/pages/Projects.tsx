import {
  ProjectsGrid,
  ProjectsHero,
} from "../components/projects";
import { useProjects } from "../hooks/useProjects";

export default function Projects() {
  const { projects, isLoading, error } = useProjects();

  return (
    <div className="space-y-28 py-20">
      <ProjectsHero />

      <ProjectsGrid
        projects={projects}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
