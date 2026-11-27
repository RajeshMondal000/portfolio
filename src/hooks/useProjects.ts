import { Projects } from "../data/projects";
import type { Project } from "../types";

interface ProjectsState {
  projects: Project[];
  featuredProjects: Project[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Returns the curated portfolio catalogue.
 *
 * Projects are intentionally not populated from every public GitHub
 * repository: the portfolio should control its own titles, order,
 * descriptions and featured status.
 */
export function useProjects(): ProjectsState {
  return {
    projects: Projects,
    featuredProjects: Projects.filter((project) => project.featured),
    isLoading: false,
    error: null,
  };
}
