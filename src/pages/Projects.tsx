import {
  ProjectsGrid,
  ProjectsHero,
} from "../components/projects";
import { useProjects } from "../hooks/useProjects";
import { featuredProjects } from "../data/featured-projects";

export default function Projects() {
  const { projects, isLoading, error } = useProjects();
  const displayProjects = projects.length > 0 ? projects : featuredProjects;

  return (
    <div className="space-y-28 py-20">
      <ProjectsHero />

      <ProjectsGrid
        projects={displayProjects}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
