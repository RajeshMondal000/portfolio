import ProjectCard from "../../components/projects/ProjectCard";
import ProjectRail from "../../components/projects/ProjectRail";
import { Button, Container, SectionHeader } from "../../components/ui";
import Section from "../../components/layout/Section";
import { SECTION_IDS } from "../../constants/sections";
import { useProjects } from "../../hooks/useProjects";

export default function FeaturedProjects() {
  const { featuredProjects } = useProjects();

  if (featuredProjects.length === 0) return null;

  return (
    <Section id={SECTION_IDS.featuredProjects} label="Featured projects">
      <Container>
        <SectionHeader
          badge="FEATURED"
          title="Featured Projects"
          description="Some of my best work."
        />
        <ProjectRail>
          {featuredProjects.map((project) => (
            <div key={project.slug} className="w-[min(23rem,82vw)] shrink-0">
              <ProjectCard project={project} />
            </div>
          ))}
        </ProjectRail>
        <div className="mt-5 text-center">
          <Button to="/projects">Explore More Projects</Button>
        </div>
      </Container>
    </Section>
  );
}
