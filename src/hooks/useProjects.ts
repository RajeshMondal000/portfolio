import { Projects } from "../data/projects";

const featuredProjects = Projects.filter((project) => project.featured);

/** Returns the curated portfolio catalogue. */
export function useProjects() {
  return { projects: Projects, featuredProjects };
}
