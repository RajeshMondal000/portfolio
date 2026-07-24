import {
  FeaturedProjects,
  ProjectsGrid,
  ProjectsHero,
} from "../components/projects";

export default function Projects() {
  return (
    <div className="space-y-28 py-20">
      <ProjectsHero />

      <FeaturedProjects />

      <ProjectsGrid />
    </div>
  );
}
