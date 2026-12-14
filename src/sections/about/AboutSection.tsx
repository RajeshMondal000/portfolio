import Section from "../../components/layout/Section";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import Journey from "./Journey";

export default function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} label="About me">
      <Container>
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-4xl font-bold">About Me</h2>
          <p className="mt-4 leading-8 text-[var(--muted)]">
            I'm Rajesh, a Computer Science undergraduate from Kolkata who likes turning AI ideas into
            things people can use. I work across computer vision, retrieval systems and full-stack
            development, and I explore 3D design when I step away from code.
          </p>
        </header>
        <Journey />
      </Container>
    </Section>
  );
}
