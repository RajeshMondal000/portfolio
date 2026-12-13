import Section from "../../components/layout/Section";
import { Container } from "../../components/ui";
import { SECTION_IDS } from "../../constants/sections";
import ResumeViewer from "./ResumeViewer";

export default function ResumeSection() {
  return (
    <Section id={SECTION_IDS.resume} label="Resume">
      <Container>
        <ResumeViewer />
      </Container>
    </Section>
  );
}
