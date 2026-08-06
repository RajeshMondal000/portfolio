import {
  ProjectsGrid,
  ProjectsHero,
} from "../components/projects";

export default function Projects() {
  return (
    <div className="relative z-10 space-y-28 py-3">
      <ProjectsHero />

      <ProjectsGrid />
    </div>
  );
}
