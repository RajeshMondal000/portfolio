import { Container, SectionHeader } from "../../components/ui";

export default function ProjectsHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="PROJECTS"
          title="Things I've Built"
          description="A selection of AI, machine learning, computer vision and full-stack projects. Open any project to dive into its architecture, technical decisions, and implementation"
        />
      </Container>
    </section>
  );
}
