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
        <ProjectScannerStage projects={featuredProjects} />
      </div>
    </Section>
  );
}