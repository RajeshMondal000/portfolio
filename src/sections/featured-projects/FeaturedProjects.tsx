import "./featured-projects.css";

import Section from "../../components/layout/Section";
import { SECTION_IDS } from "../../constants/sections";
import { useProjects } from "../../hooks/useProjects";
import ProjectScannerStage from "./ProjectScannerStage";

export default function FeaturedProjects() {
  const { featuredProjects } = useProjects();

  if (featuredProjects.length === 0) return null;

  return (
    <Section id={SECTION_IDS.featuredProjects} label="Featured projects">
      <div className="featured-mission-shell">
        <header className="featured-mission-heading">
          <div className="featured-mission-title-frame">
            <span className="featured-mission-corner featured-mission-corner--tl" />
            <span className="featured-mission-corner featured-mission-corner--tr" />
            <span className="featured-mission-corner featured-mission-corner--bl" />
            <span className="featured-mission-corner featured-mission-corner--br" />
            <h2>Featured Projects</h2>
          </div>
          <p><span /> Orbital project scanner <span className="featured-heading-coordinate">SYS // 04</span></p>
        </header>

        <ProjectScannerStage projects={featuredProjects} />
      </div>
    </Section>
  );
}
