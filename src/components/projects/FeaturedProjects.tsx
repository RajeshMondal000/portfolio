

import { useProjects } from "../../hooks/useProjects";

import {
  Container,
  SectionHeader,
} from "../../components/ui";

import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const {
    featuredProjects,
    isLoading,
    error,
  } = useProjects();

  if (isLoading) {
    return (
      <Container>
        Loading projects...
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        {error}
      </Container>
    );
  }

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section>
      <Container>
        <SectionHeader
          badge="FEATURED"
          title="Featured Projects"
          description="Some of my best work."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 sm:gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.githubRepo}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
