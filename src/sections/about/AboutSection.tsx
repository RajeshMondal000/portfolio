import Section from "../../components/layout/Section";
import { Container, SectionHeader } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import Journey from "./Journey";

export default function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} label="About me">
      <Container>
        <SectionHeader
          badge="ABOUT"
          title="My Journey"
          description="I'm a Computer Science undergraduate working on AI/ML and full-stack development, currently a research intern at IIT Patna. Outside code, I explore 3D design."
        />
        <Journey />
      </Container>
    </Section>
  );
}
