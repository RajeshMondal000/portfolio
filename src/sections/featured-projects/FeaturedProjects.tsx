import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProjectCard from "../../components/projects/ProjectCard";
import ProjectRail from "../../components/projects/ProjectRail";
import Section from "../../components/layout/Section";
import { SECTION_IDS } from "../../constants/sections";
import { useProjects } from "../../hooks/useProjects";

export default function FeaturedProjects() {
  const { featuredProjects } = useProjects();

  if (featuredProjects.length === 0) return null;

  return (
    <Section id={SECTION_IDS.featuredProjects} label="Featured projects">
      <h2 className="mb-2 text-center text-4xl font-bold">Featured Projects</h2>
      <ProjectRail
        items={[
          ...featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />),
          <Link key="more" to="/projects" className="rail-more">
            <span>Explore more projects</span>
            <ArrowUpRight size={40} aria-hidden="true" />
          </Link>,
        ]}
      />
    </Section>
  );
}
