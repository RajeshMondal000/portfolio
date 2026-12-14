import ProjectCard from "../../components/projects/ProjectCard";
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
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {featuredProjects.map((project) => (
            <div key={project.slug} className="w-full md:w-[calc(50%-1rem)] xl:w-[calc(33.333333%-1.333333rem)]">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/projects">Explore More Projects</Button>
        </div>
      </Container>
    </Section>
  );
}
