import { Container, SectionHeader } from "../../components/ui";

export default function ProjectsHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="PROJECTS"
          title="Things I've Built"
          description="A selection of AI, machine learning, computer vision and full-stack projects. Explore the technical decisions, architecture and implementation behind each project."
        />
      </Container>
    </section>
  );
}
