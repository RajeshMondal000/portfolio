
import Section from "../../components/layout/Section";
import {
  Container,
  SectionHeader,
} from "../../components/ui";

import { SECTION_IDS } from "../../constants/sections";
import ResumeViewer from "./ResumeViewer";

export default function ResumeSection() {
  return (
    <Section id={SECTION_IDS.resume} label="Resume">

      <Container>

        <SectionHeader
          badge="RESUME"
          title="Resume & Professional Experience"
          description="Explore my academic background, technical experience, achievements, and selected projects in my professional resume."
        />

        <ResumeViewer />

      </Container>

    </Section>
  );
}
