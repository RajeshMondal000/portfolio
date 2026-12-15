import { useProjects } from "../../hooks/useProjects";
import { SECTION_IDS } from "../../constants/sections";
import OrbitalProjectStage from "./OrbitalProjectStage";
import "./featured-projects.css";

/** Full-screen orbital navigation for the curated featured project set. */
export default function FeaturedProjects() {
  const { featuredProjects } = useProjects();
  if (featuredProjects.length === 0) return null;

  return (
    <section
      id={SECTION_IDS.featuredProjects}
      aria-label="Featured projects"
      tabIndex={-1}
      className="orbital-project-section outline-none"
    >
      <header className="orbital-project-heading">
        <div className="orbital-heading-frame">
          <span className="orbital-heading-corner orbital-heading-tl" aria-hidden="true" />
          <span className="orbital-heading-corner orbital-heading-br" aria-hidden="true" />
          <h2>FEATURED PROJECTS</h2>
        </div>
        <p><span /> ORBITAL MISSION DEPLOYMENTS</p>
      </header>

      <OrbitalProjectStage projects={featuredProjects} />
    </section>
  );
}
